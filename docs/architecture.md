# System Architecture & Component Interactions

```mermaid
flowchart TD
    subgraph CLIENT ["Frontend Layer (React + TypeScript + Vite + Tailwind CSS)"]
        UI["User Interface (17+ Modular Views)"]
        StateStore["Auth & Digital Twin State"]
        ServiceLayer["API Services (apiClient, skin, routine, ai, safety)"]
    end

    subgraph API_GATEWAY ["Backend Layer (FastAPI)"]
        Routers["FastAPI Routers (/api/auth, /skin, /routine, /products, /ai, /rag, /safety)"]
        Security["JWT & Password Hash (Bcrypt)"]
    end

    subgraph AI_PIPELINE ["AI & Intelligence Engine"]
        Vision["SkinAnalysisModel & ImageQualityChecker"]
        OCR["OCRService & INCI Tokenizer"]
        RAG["RAGService & Semantic Embeddings"]
        LLM["LLMService (Gemini / Offline Grounded Engine)"]
        Safety["Deterministic Safety Engine (SAFETY-001 to 008)"]
    end

    subgraph STORAGE ["Storage & Persistence"]
        DB[("MongoDB / Document Store")]
        VectorDB[("Modular Local Vector Store / Knowledge Base")]
        Uploads[("Standardized Image Storage (/uploads)")]
    end

    UI <--> ServiceLayer
    ServiceLayer <--> Routers
    Routers --> Security
    Routers --> Vision
    Routers --> OCR
    Routers --> DB
    Routers --> RAG
    RAG <--> VectorDB
    RAG --> LLM
    LLM --> Safety
    Safety --> Routers
    Vision --> Uploads
```

## Data Flow Pipeline
1. **User Observation Capture:** User uploads or captures an image via the webcam/file input.
2. **Quality Verification:** `ImageQualityChecker` assesses gradient sharpness, luminance distribution, resolution (>=200x200), and facial presence, producing a composite quality score (0-100).
3. **Computer Vision Feature Extraction:** `SkinAnalysisModel` measures visible characteristics (*apparent dryness*, *visible redness*, *apparent sheen*, *visible blemishes*, *texture variations*), assigning non-diagnostic confidence grades.
4. **Digital Twin Context Injection:** The user's twin state combines latest visual observations, reported sensitivities, and active products.
5. **RAG Vector Search:** `RAGService` retrieves relevant knowledge chunks from the modular local vector store based on formulation queries and routine structure. The store boundary can be replaced with ChromaDB for a production or research deployment.
6. **Generative Modeling & Optimization:** `LLMService` synthesizes personalized guidance based strictly on retrieved facts.
7. **Independent Safety Engine Audit:** `SafetyEngine` validates the response against active ingredient conflict rules, allergen databases, and filters all diagnostic claims before delivering to the client.
