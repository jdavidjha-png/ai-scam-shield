import os
import psycopg
from pgvector.psycopg import register_vector
from dotenv import load_dotenv

load_dotenv()

_conn = None


def get_db_connection():
    """Returns a live, reusable PostgreSQL connection with pgvector registered."""
    global _conn

    # Verify cached connection is actually alive (handles Supabase idle SSL disconnects)
    if _conn is not None and not _conn.closed:
        try:
            _conn.execute("SELECT 1")
            return _conn
        except Exception:
            try:
                _conn.close()
            except Exception:
                pass
            _conn = None

    database_url = os.getenv("DATABASE_URL")
    if database_url:
        _conn = psycopg.connect(database_url)
        register_vector(_conn)
        return _conn

    host = os.getenv("DB_HOST", "localhost")
    port = int(os.getenv("DB_PORT", "5432"))
    dbname = os.getenv("DB_NAME", "ai_scam_shield")
    user = os.getenv("DB_USER", "macbook")
    password = os.getenv("DB_PASSWORD", None)

    conn_kwargs = {
        "host": host,
        "port": port,
        "dbname": dbname,
        "user": user,
    }
    if password:
        conn_kwargs["password"] = password

    try:
        _conn = psycopg.connect(**conn_kwargs)
    except Exception:
        # Fallback to local Unix domain socket on macOS
        fallback_kwargs = dict(conn_kwargs)
        fallback_kwargs["host"] = "/tmp"
        _conn = psycopg.connect(**fallback_kwargs)
    register_vector(_conn)

    return _conn
