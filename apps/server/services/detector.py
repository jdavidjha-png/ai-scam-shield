import os
import re
from typing import List, Dict, Any, Tuple
from urllib.parse import urlparse
from dotenv import load_dotenv

from .db import get_db_connection

load_dotenv()

# Singleton clients
_groq_client = None
_embedding_model = None

SUSPICIOUS_TLDS = {
    ".xyz", ".top", ".buzz", ".click", ".club", ".work", ".gq", ".cf",
    ".tk", ".ml", ".ga", ".fit", ".icu", ".rest", ".live", ".cam"
}


def extract_and_analyze_urls(text: str) -> List[Dict[str, Any]]:
    """Extracts URLs and evaluates potential phishing domain characteristics."""
    url_pattern = r'https?://[^\s<>"]+|www\.[^\s<>"]+'
    urls = re.findall(url_pattern, text)
    analyses = []

    for raw_url in set(urls):
        url_to_parse = raw_url if raw_url.startswith("http") else f"http://{raw_url}"
        try:
            parsed = urlparse(url_to_parse)
            domain = parsed.netloc.lower()
            is_ip = bool(re.match(r'^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}', domain))
            has_suspicious_tld = any(domain.endswith(tld) for tld in SUSPICIOUS_TLDS)
            is_shortener = any(short in domain for short in ["bit.ly", "tinyurl.com", "t.co", "cutt.ly", "rb.gy"])

            risk = "safe"
            flags = []
            if is_ip:
                risk = "high"
                flags.append("Direct IP address used instead of domain name")
            if has_suspicious_tld:
                risk = "high"
                flags.append("Domain uses a high-risk / low-trust top-level domain (TLD)")
            if is_shortener:
                risk = "medium"
                flags.append("URL shortener obscures destination link")
            if "@" in raw_url:
                risk = "high"
                flags.append("URL contains '@' sign (credential spoofing tactic)")

            analyses.append({
                "url": raw_url,
                "domain": domain,
                "risk": risk,
                "flags": flags
            })
        except Exception:
            continue

    return analyses


def get_groq_client():
    """Returns a singleton instance of the Groq client."""
    global _groq_client
    if _groq_client is None:
        from groq import Groq
        api_key = os.getenv("GROQ_API_KEY")
        _groq_client = Groq(api_key=api_key)
    return _groq_client


def get_embedding_model():
    """Returns a singleton instance of the SentenceTransformer model."""
    global _embedding_model
    if _embedding_model is None:
        from sentence_transformers import SentenceTransformer
        _embedding_model = SentenceTransformer("all-MiniLM-L6-v2")
    return _embedding_model


def search_knowledge(question: str, limit: int = 3) -> List[Tuple[Any, ...]]:
    """Finds the most relevant knowledge chunks using vector similarity."""
    model = get_embedding_model()
    question_embedding = model.encode(
        question,
        normalize_embeddings=True
    )

    db = get_db_connection()
    with db.cursor() as cur:
        cur.execute(
            """
            SELECT
                id,
                source_file,
                content,
                1 - (embedding <=> %s) AS similarity
            FROM knowledge_base
            WHERE embedding IS NOT NULL
            ORDER BY embedding <=> %s
            LIMIT %s;
            """,
            (
                question_embedding,
                question_embedding,
                limit
            )
        )
        return cur.fetchall()


def generate_answer(question: str) -> str:
    """Analyzes a suspicious message using RAG knowledge + URL heuristics in structured format."""
    results = search_knowledge(question)
    url_findings = extract_and_analyze_urls(question)

    url_context = ""
    if url_findings:
        url_context = "\nExtracted URL Analysis:\n" + "\n".join(
            f"- {item['url']} (Risk: {item['risk']}): {', '.join(item['flags']) if item['flags'] else 'No immediate blacklist indicator'}"
            for item in url_findings
        )

    # Combine retrieved chunks
    context = "\n\n".join(
        row[2] for row in results
    )
    if url_context:
        context += f"\n{url_context}"

    client = get_groq_client()
    model_name = os.getenv("GROQ_MODEL", "openai/gpt-oss-20b")

    response = client.chat.completions.create(
        model=model_name,
        messages=[
            {
                "role": "system",
                "content": """You are AI Scam Shield, a scam-detection expert.
Use the retrieved knowledge and URL analysis to evaluate the user's message. Do not invent facts.

Respond ONLY in this exact plain-text structured format (no markdown bold on labels):
1. Verdict: [SCAM or SUSPICIOUS or LEGITIMATE]
2. Confidence: [percentage like 94%]
3. Reasoning: [2-3 clear sentences explaining why the message is dangerous or safe]
4. Red Flags:
- [warning sign 1]
- [warning sign 2]
- [warning sign 3]
5. Recommendation: [concrete safe next step for the user]"""
            },
            {
                "role": "user",
                "content": f"""Knowledge:

{context}

User message:

{question}

Provide the structured scam analysis now."""
            }
        ],
        temperature=0.2
    )

    return response.choices[0].message.content or ""


def answer_document_qa(question: str, limit: int = 3) -> Dict[str, Any]:
    """Answers a question using lesson documents and returns answers with citations."""
    results = search_knowledge(question, limit=limit)

    sources = [
        {
            "id": row[0],
            "source_file": row[1],
            "content": row[2],
            "similarity": round(float(row[3]), 4)
        }
        for row in results
    ]

    context = "\n\n".join(
        f"Source ({row[1]}):\n{row[2]}" for row in results
    )

    client = get_groq_client()
    model_name = os.getenv("GROQ_MODEL", "openai/gpt-oss-20b")

    response = client.chat.completions.create(
        model=model_name,
        messages=[
            {
                "role": "system",
                "content": """You are AI Scam Shield, a helpful and knowledgeable scam-safety assistant.
Answer the user's question clearly, practically, and accurately using the provided knowledge chunks retrieved from the lesson documents.
If the question is about identifying, verifying, avoiding, or reporting scams, provide concrete steps and safe actions.
Format your answer with clear bullet points and readable paragraphs.
Do not invent false facts."""
            },
            {
                "role": "user",
                "content": f"""Knowledge:
{context}

User question:
{question}

Provide a clear, helpful, and well-structured answer:"""
            }
        ],
        temperature=0.2
    )

    return {
        "answer": response.choices[0].message.content,
        "sources": sources
    }
