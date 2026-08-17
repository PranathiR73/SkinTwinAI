# SkinTwin AI — Project Overview & Academic Specification

## 1. Official Project Description
**SkinTwin AI** is a multimodal Generative AI-based personalized skincare digital twin that combines computer vision, user profiling, product and ingredient analysis, retrieval-augmented generation (RAG), large language models (LLMs), deterministic safety validation, personalized routine optimization, and longitudinal progress tracking to provide grounded general skincare information while explicitly avoiding medical diagnosis.

---

## 2. Problem Statement
Modern consumer skincare is plagued by information overload, unverified social media trends, incompatible active ingredient stacking, and aggressive marketing claims. Most commercial skincare apps either act as basic affiliate product storefronts or attempt dangerous, unreliable algorithmic disease diagnoses without medical qualifications. Consumers lack an evidence-based, personalized digital twin that integrates their actual skin observations, active routine steps, cosmetic formulation ingredients, and personal sensitivities into a cohesive, safety-checked intelligence system.

---

## 3. Proposed Solution
SkinTwin AI solves this challenge through a multi-tiered architecture:
1. **Multimodal Computer Vision Observation:** Performs standardized image quality checks (blur, lighting, resolution, face visibility) before extracting visible characteristics (*apparent dryness*, *visible redness*, *apparent sheen*, *visible blemishes*, *texture nuances*) without making clinical disease claims.
2. **Dynamic Digital Twin Profile:** Maintains an evolving digital model of the user's skin context, climate factors, sensitivities, product shelf, and routine steps.
3. **Curated RAG Knowledge Base:** Employs ChromaDB vector search across evidence-backed cosmetic dermatology documents covering active ingredients, skin barrier biology, and pH balance.
4. **Independent Deterministic Safety Engine:** Runs multi-rule safety audits (`SAFETY-001` through `SAFETY-008`) inspecting sensitivity conflicts, hazardous active combinations, missing daytime SPF, and sanitizing diagnostic terminology.
5. **Longitudinal Progress Tracking:** Tracks multi-week visual shifts with before/after comparison sliders and trend charts.

---

## 4. Key Academic Novelties
Unlike naive pipelines that simply classify an image or query a public chatbot, SkinTwin AI models the user's holistic skincare state:
```text
Skin Image + User Profile + Current Skincare Routine + Shelf Products + Ingredients + Sensitivities + Longitudinal Observations
                                ↓
                      Multimodal AI Processing
                                ↓
                     Personalized SkinTwin State
                                ↓
                     RAG Knowledge Retrieval
                                ↓
                      Generative AI / LLM
                                ↓
                    Safety Engine Validation
                                ↓
                   Personalized Skincare Guidance
                                ↓
                    Longitudinal Progress Tracking
```
