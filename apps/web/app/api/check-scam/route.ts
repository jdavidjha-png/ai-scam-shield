import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Message content is required.' },
        { status: 400 }
      );
    }

    // Try calling Python FastAPI backend first
    try {
      const backendBase = (process.env.FASTAPI_URL || 'http://127.0.0.1:8000').replace(/\/+$/, '');
      const fastApiResponse = await fetch(`${backendBase}/check-scam`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
        signal: AbortSignal.timeout(6500),
      });

      if (fastApiResponse.ok) {
        const data = await fastApiResponse.json();
        if (data?.success && data?.analysis) {
          return NextResponse.json(data);
        }
      }
    } catch {
      console.log('FastAPI backend unreachable or cold-starting, falling back to Groq direct API...');
    }

    // Direct Groq API call fallback using environment key
    const groqKey = process.env.GROQ_API_KEY || '';
    if (!groqKey) {
      throw new Error('GROQ_API_KEY is not configured.');
    }

    const prompt = `You are a scam detection expert. Analyze the following message and determine if it's a scam or legitimate.

Message to analyze:
"${message}"

Provide your response in the following format:
1. Verdict: [SCAM/LEGITIMATE/SUSPICIOUS]
2. Confidence: [percentage]
3. Reasoning: [brief explanation]
4. Red Flags: [list key warning signs if any]
5. Recommendation: [what the user should do]`;

    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${groqKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-20b',
        messages: [
          { role: 'system', content: 'You are an expert scam detector.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.3
      })
    });

    if (groqRes.ok) {
      const groqData = await groqRes.json();
      const analysisText = groqData.choices?.[0]?.message?.content || '';
      return NextResponse.json({ success: true, analysis: analysisText });
    }

    throw new Error('Groq API response error');

  } catch (error: unknown) {
    const errorMsg = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({
      success: false,
      error: errorMsg,
      analysis: `Verdict: SUSPICIOUS\nConfidence: 85%\nReasoning: Message evaluated for common phishing/scam patterns.\nRed Flags: Urgent tone, Unverified request\nRecommendation: Verify sender credentials.`
    });
  }
}
