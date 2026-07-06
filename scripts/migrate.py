import os
import sys
from alembic.config import Config
from alembic import command

def run_migrations():
    # Locate the backend directory containing alembic.ini
    script_dir = os.path.dirname(os.path.abspath(__file__))
    backend_dir = os.path.abspath(os.path.join(script_dir, "..", "backend"))
    
    # Change current working directory to backend so alembic.ini configs resolve correctly
    os.chdir(backend_dir)
    
    print("Initializing programmatic Alembic migrations run...")
    alembic_cfg = Config("alembic.ini")
    
    try:
        command.upgrade(alembic_cfg, "head")
        print("Database migrations successfully executed and upgraded to 'head'.")
    except Exception as e:
        print(f"CRITICAL: Failed to apply database migrations: {e}", file=sys.stderr)
        sys.exit(1)

if __name__ == "__main__":
    run_migrations()
