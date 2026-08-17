# Deployment & Docker Setup Guide

SkinTwin AI is container-ready and can be run locally or deployed via Docker Compose.

## 1. Local Development (Standard)

### Step 1: Start Backend (FastAPI)
```powershell
cd backend
$env:PYTHONPATH='.'
uvicorn app.main:app --reload --port 8000
```
Backend API will be accessible at: `http://localhost:8000`
Interactive Swagger Docs: `http://localhost:8000/docs`

### Step 2: Start Frontend (Vite)
```bash
cd frontend
npm run dev
```
Frontend web application will be accessible at: `http://localhost:5173`

---

## 2. Docker Compose Deployment
Create a root `.env` file from `.env.example`, set a long random `JWT_SECRET`,
and optionally add a Gemini `LLM_API_KEY`. Do not commit the `.env` file.

```powershell
Copy-Item .env.example .env
```

Run the complete multi-container stack (Frontend + Backend + MongoDB):
```bash
docker compose up --build
```

### Services Started:
- **`backend`**: FastAPI application on port `8000`
- **`frontend`**: Nginx serving the React build on `http://localhost:5173`
- **`mongodb`**: MongoDB document store on port `27017`

To run in the background, use `docker compose up --build -d`; use
`docker compose logs -f backend` to inspect the API logs. For a public
deployment, put the frontend behind HTTPS, restrict `CORS_ORIGINS` to the
public frontend origin, use a managed MongoDB deployment, and store values
from `.env` in the hosting provider's secret manager.
