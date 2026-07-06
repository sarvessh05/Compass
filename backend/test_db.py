import psycopg2

DATABASE_URL = "postgresql://neondb_owner:npg_e85QAiDnHoOL@ep-weathered-bread-aokjgdbe-pooler.c-2.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"

def test_connection():
    print("Connecting to Neon PostgreSQL...")
    try:
        conn = psycopg2.connect(DATABASE_URL)
        cur = conn.cursor()
        cur.execute("SELECT version();")
        db_version = cur.fetchone()
        print(f"Connection successful! PostgreSQL version: {db_version[0]}")
        cur.close()
        conn.close()
    except Exception as e:
        print(f"Error connecting to database: {e}")

if __name__ == "__main__":
    test_connection()
