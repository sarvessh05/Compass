#!/bin/bash
# Compass Database Backup Utility
set -e

# Take database URL from parameter or fallback to env var
DB_URL=${1:-$DATABASE_URL}

if [ -z "$DB_URL" ]; then
  echo "CRITICAL ERROR: DATABASE_URL environment variable is not defined." >&2
  exit 1
fi

# Attempt to extract the database name for the filename prefix
DB_NAME=$(echo "$DB_URL" | awk -F/ '{print $NF}' | cut -d? -f1)
if [ -z "$DB_NAME" ]; then
  DB_NAME="compass_db"
fi

TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKUP_DIR="$SCRIPT_DIR/../backups"

mkdir -p "$BACKUP_DIR"
BACKUP_FILE="$BACKUP_DIR/${DB_NAME}_backup_${TIMESTAMP}.sql.gz"

echo "Running pg_dump for database '${DB_NAME}'..."
pg_dump "$DB_URL" | gzip > "$BACKUP_FILE"

echo "DATABASE BACKUP COMPLETED: $BACKUP_FILE"
