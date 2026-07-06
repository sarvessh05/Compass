import sys
import os
import gzip
import psycopg2

def verify_backup(backup_path: str, test_db_url: str):
    """Restores a compressed pg_dump sql script to a target db and verifies schemas."""
    print(f"Starting verification for backup path: {backup_path}")
    if not os.path.exists(backup_path):
        print(f"CRITICAL ERROR: Backup file not found at path: {backup_path}", file=sys.stderr)
        sys.exit(1)

    is_gzip = backup_path.endswith(".gz")
    
    try:
        print("Connecting to target verification database...")
        conn = psycopg2.connect(test_db_url)
        conn.autocommit = True
        cur = conn.cursor()
        
        # Reset schema for a clean-slate restore verification
        print("Cleaning verification database schema...")
        cur.execute("DROP SCHEMA IF EXISTS public CASCADE; CREATE SCHEMA public;")
        
        # Decompress and execute SQL
        print("Executing backup SQL statements...")
        if is_gzip:
            with gzip.open(backup_path, "rt", encoding="utf-8") as f:
                sql_content = f.read()
        else:
            with open(backup_path, "r", encoding="utf-8") as f:
                sql_content = f.read()
                
        cur.execute(sql_content)
        print("SQL script restoration completed successfully.")
        
        # Verify critical table schemas are restored correctly
        cur.execute(
            "SELECT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'audit_logs');"
        )
        audit_logs_exists = cur.fetchone()[0]
        
        if audit_logs_exists:
            print("BACKUP VERIFICATION SUCCESSFUL: 'audit_logs' table exists in restored schema.")
            cur.close()
            conn.close()
            return True
        else:
            print("BACKUP VERIFICATION FAILED: 'audit_logs' table not found in restored schema.", file=sys.stderr)
            cur.close()
            conn.close()
            sys.exit(1)
            
    except Exception as e:
        print(f"BACKUP VERIFICATION CRASHED: {e}", file=sys.stderr)
        sys.exit(1)

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python verify_backup.py <path_to_backup_file> <verification_database_url>")
        sys.exit(1)
    verify_backup(sys.argv[1], sys.argv[2])
