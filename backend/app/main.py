import os
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.config import settings
from app.database import db
from app.rag.ingest import ingest_knowledge_base
from app.utils.seed_data import seed_database

# Routers
from app.routers import auth, profile, skin, products, ingredients, routine, ai, rag, safety, privacy

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print(f"[{settings.PROJECT_NAME}] Starting up...")
    db.connect()
    try:
        ingest_knowledge_base()
    except Exception as e:
        print(f"[RAG Ingestion Warning] {e}")
        
    try:
        if db.users.count_documents({}) == 0:
            print("[Database Seed] Seeding demo user data...")
            seed_database()
    except Exception as e:
        print(f"[Seed Warning] {e}")
        
    yield
    # Shutdown
    print(f"[{settings.PROJECT_NAME}] Shutting down...")

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.PROJECT_VERSION,
    description="Multimodal Generative AI-Based Personalized Skincare Digital Twin Backend API",
    lifespan=lifespan
)

# Setup CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount Static File Uploads
os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=settings.UPLOAD_DIR), name="uploads")

# Include Routers
app.include_router(auth.router, prefix=settings.API_PREFIX)
app.include_router(profile.router, prefix=settings.API_PREFIX)
app.include_router(skin.router, prefix=settings.API_PREFIX)
app.include_router(products.router, prefix=settings.API_PREFIX)
app.include_router(ingredients.router, prefix=settings.API_PREFIX)
app.include_router(routine.router, prefix=settings.API_PREFIX)
app.include_router(ai.router, prefix=settings.API_PREFIX)
app.include_router(rag.router, prefix=settings.API_PREFIX)
app.include_router(safety.router, prefix=settings.API_PREFIX)
app.include_router(privacy.router, prefix=settings.API_PREFIX)

@app.get("/")
async def root():
    return {
        "system": settings.PROJECT_NAME,
        "version": settings.PROJECT_VERSION,
        "status": "online",
        "description": "Multimodal Generative AI Skincare Digital Twin",
        "docs_url": "/docs"
    }

@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "database": "connected" if db.is_connected else "in_memory_resilient",
        "version": settings.PROJECT_VERSION
    }
