# Compass ERP Workspace

Compass is a high-performance ERP system designed for precision manufacturing and business orchestration.

## Project Structure
- `frontend/`: React SPA client built with Vite and TailwindCSS v4.
- `backend/`: FastAPI Python server handling APIs, logs, database transactions, and background tasks.
- `shared/`: Shared config, typings, and schema blueprints.
- `docs/`: API specs and architectural diagrams.
- `scripts/`: Devops, database migrations, and testing tools.
- `docker/`: Docker-Compose orchestration configuration.

## Getting Started

### Prerequisites
- Python 3.11+
- Node.js 18+
- Docker & Docker Compose (optional, for local services)

### Database Setup
To run local PostgreSQL and Redis services:
```bash
docker-compose -f docker/docker-compose.yml up -d
```

### Backend Startup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Activate the virtual environment:
   - On Windows:
     ```bash
     .venv\Scripts\activate
     ```
   - On Unix/macOS:
     ```bash
     source .venv/bin/activate
     ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Copy environment template and fill values:
   ```bash
   cp ../.env.development .env
   ```
5. Run the development server:
   ```bash
   uvicorn app.main:app --reload
   ```

### Frontend Startup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
