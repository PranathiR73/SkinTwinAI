# AI Architecture & Multimodal Pipeline

SkinTwin AI integrates three core AI components:

## 1. Computer Vision & Standardized Quality Check
- **Quality Verification (`ImageQualityChecker`):**
  - Resolution validation ($\ge 200 \times 200$ px).
  - Sharpness via gradient variance ($G_x^2 + G_y^2 \ge 45$).
  - Mean luminance check ($40 \le \mu \le 230$).
  - Skin chromatic ratio in RGB color space.
- **Visible Characteristics Extraction (`SkinAnalysisModel`):**
  - *Apparent Dryness:* High-frequency micro-texture variance and surface reflectance.
  - *Visible Redness:* Normalized chromatic deviation $(R - \frac{G+B}{2})$ across segmented skin masks.
  - *Apparent Oiliness / Sheen:* Specular highlight cluster density.
  - *Visible Blemishes:* Local contrast disparities in the green/luminance channel.
  - *Surface Texture:* Standard deviation of tonal luminance.

## 2. Retrieval-Augmented Generation (RAG)
- Pre-indexes curated cosmetic dermatology markdown documents in `knowledge_base/`.
- Documents are parsed into semantic H2 section chunks with metadata (`document_id`, `title`, `category`, `source`, `chunk_id`, `version`).
- Vector search retrieves top-k relevant chunks to ground all LLM prompts in empirical formulation guidelines.

## 3. Large Language Model (LLM) Service
- Provider-agnostic abstraction (`LLMService`) supporting Google Gemini (`gemini-1.5-flash`), OpenAI, or offline grounded generation.
- Enforces strict structured Pydantic outputs (`AIRoutineReviewResponse`, `AIRoutineOptimizeResponse`, `AIProgressReportResponse`, `AIChatResponse`).
- Automatically pipes all generation through the independent **Safety Engine**.
