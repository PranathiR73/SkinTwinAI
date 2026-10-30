# SkinTwin AI — Multimodal Generative AI-Based Personalized Skincare Digital Twin

[![FastAPI](https://img.shields.io/badge/FastAPI-0.110+-009688.svg?style=flat&logo=fastapi)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-18/19-61DAFB.svg?style=flat&logo=react)](https://reactjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6.svg?style=flat&logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4+-38B2AC.svg?style=flat&logo=tailwind-css)](https://tailwindcss.com)
[![ChromaDB](https://img.shields.io/badge/RAG-ChromaDB-FF6F00.svg?style=flat)](https://www.trychroma.com)
[![Python Tests](https://img.shields.io/badge/Pytest-Passing-brightgreen.svg?style=flat)](https://docs.pytest.org)

> **Official Project Description:**  
> SkinTwin AI is a multimodal Generative AI-based personalized skincare digital twin that combines computer vision, user profiling, product and ingredient analysis, retrieval-augmented generation (RAG), large language models (LLMs), deterministic safety validation, personalized routine optimization, and longitudinal progress tracking to provide grounded general skincare information while explicitly avoiding medical diagnosis.

---

## 🌟 Key Highlights & Academic Novelty

Unlike basic cosmetic chatbots or isolated image classifiers, **SkinTwin AI** models a holistic digital twin of the user:
```text
Skin Image + User Profile + Current Routine + Products + Ingredients + Sensitivities + Longitudinal Check-ins
                                          ↓
                                Multimodal AI Processing
                                          ↓
                               Personalized SkinTwin State
                                          ↓
                                RAG Knowledge Retrieval
                                          ↓
                                 Generative AI / LLM
                                          ↓
                             Deterministic Safety Engine
                                          ↓
                               Personalized Guidance
                                          ↓
                            Longitudinal Progress Tracking
```

### 1. Medical Limitation & Non-Diagnostic Scope
- **Non-Diagnostic Framing:** Replaces disease claims with observable cues (*"apparent dryness"*, *"visible redness"*, *"texture-related characteristics"*).
- **Medical Interceptor:** Automated safety filter intercepts diagnostic words (e.g. *"acne disease"*, *"cured"*) and guarantees mandatory disclaimers across all AI screens.

---



## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18/19, TypeScript, Vite, Tailwind CSS, Lucide React, Recharts |
| **Backend** | Python 3.10+, FastAPI, Pydantic v2, Pydantic-Settings |
| **Database** | MongoDB Atlas / PyMongo with resilient local document store |
| **RAG & Vector Search** | Modular local semantic vector store, 16 curated skincare monograph documents (ChromaDB-ready adapter boundary) |
| **AI / LLM** | Provider Abstraction (Google Gemini 1.5 Flash / Grounded Deterministic AI Provider) |
| **Computer Vision** | 5-Point Standardized Quality Checker (Sharpness, Luminance, Resolution, Face Presence) |
| **OCR & Formulation** | INCI Text Extraction, Regex Tokenizer, Cosmetic Ingredient Database |
| **Safety Layer** | Deterministic Safety Engine (`SAFETY-001` through `SAFETY-008`) |
| **DevOps** | Docker, Docker Compose, Multi-stage Nginx containerization |

---

## 🚀 Quick Start (Local Development)

### 1. Prerequisites
- **Node.js**: v18+ (tested on v20.18.3)
- **Python**: v3.10+ (tested on v3.14.0)

### 2. Backend Setup
```powershell
# Navigate to backend and set environment
cd backend
$env:PYTHONPATH='.'

# Run with uvicorn
python -m uvicorn app.main:app --reload --port 8000
```
- API Base: `http://localhost:8000`
- Interactive API Swagger: `http://localhost:8000/docs`

### 3. Frontend Setup
```bash
# Navigate to frontend and start dev server
cd frontend
npm install
npm run dev
```
- Frontend Web App: `http://localhost:5173`

---

## 🧪 Automated Testing

Run the complete backend test suite:
```powershell
$env:PYTHONPATH='backend'
python -m pytest backend/tests/ -v
```

Run frontend build verification:
```bash
cd frontend
npm run build
```

---

## 🐳 Docker Deployment

Run the complete multi-container stack in one command:
```bash
docker compose up --build
```

---

## 👤 Demo Seed Profile ("Pranathi")

The system auto-seeds demo user **Pranathi** on startup for immediate demonstration:
- **Email:** `pranathi@example.com`
- **Password:** `password123`
- **Profile:** Combination skin, concerns: *"apparent dryness"*, *"visible redness"*, sensitivities: *"Synthetic Fragrance"*.
- **3 Observations:** August 1 (Baseline), August 8 (Week 2), August 17 (Week 4 Current).
- **Shelf Products:** Hydrating Cleanser, Niacinamide Serum, Ceramide Cream, Mineral SPF 50, BHA Exfoliant.

---

## 📁 Repository Structure

```text
SkinTwinAI/
├── frontend/             # React + TypeScript + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/   # UI, Layout, Skin, Routine, and AI components
│   │   ├── pages/        # 17+ Pages (Dashboard, Analysis, Routine, Products, Progress, Safety)
│   │   ├── services/     # Typed API Service layer
│   │   └── types/        # TypeScript domain models
├── backend/              # FastAPI Python Backend
│   ├── app/
│   │   ├── ai/           # LLM Service, Prompts, Gemini & Grounded Provider
│   │   ├── auth/         # JWT Security & Password Hashing
│   │   ├── models/       # Document Schemas
│   │   ├── ocr/          # Label OCR & INCI Tokenizer
│   │   ├── rag/          # Embeddings, Vector Store, Ingestion Pipeline
│   │   ├── routers/      # REST API Routers
│   │   ├── safety/       # Deterministic Safety Engine (SAFETY-001..008)
│   │   ├── utils/        # Seed Data & Image Storage
│   │   └── vision/       # 5-Point Quality Checker & Skin Analysis
│   └── tests/            # Automated Pytest Suite
├── knowledge_base/       # 16 Curated Skincare Markdown Documents
├── docs/                 # Complete Architecture & Academic Documentation
├── docker-compose.yml    # Docker Multi-container orchestration
└── README.md             # Project Guide
```
