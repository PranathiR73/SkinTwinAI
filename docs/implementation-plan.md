# SkinTwin AI Implementation Plan

## Architecture

React and TypeScript provide the responsive client and typed service layer.
FastAPI exposes protected JSON and upload endpoints. MongoDB persists the six
main document collections, while the application retains an in-memory fallback
for an offline academic demonstration. The intelligence layer is modular:
image-quality checks and visible-characteristic analysis, OCR/ingredient
extraction, retrieval over curated knowledge documents, a swappable LLM
provider, and a deterministic safety engine.

## Delivered components

1. Foundation: landing page, authentication, onboarding, protected API access,
   dashboard, profile and settings.
2. SkinTwin: image upload, metadata and quality validation, non-diagnostic
   visible observations, history, comparison and progress reporting.
3. Product and routine management: product CRUD, ingredient extraction and
   explanation, morning/night routine editing, review and optimisation.
4. Grounded AI: curated knowledge documents, ingestion/chunking, retrieval,
   provider abstraction, structured responses and chat.
5. Safety and privacy: explainable safety rules, mandatory non-diagnostic
   framing, export and deletion endpoints, privacy and safety views.
6. Delivery: automated backend tests, production frontend build, Docker
   Compose, environment templates and architecture/API/deployment documents.

## Data model

The primary collections are `users`, `skin_profiles`, `skin_observations`,
`products`, `routines`, and `ai_insights`. All user-specific queries derive
the user ID from the verified JWT rather than accepting it from the client.

## Validation plan

- Backend: `python -m pytest backend/tests -v`
- Frontend: `npm.cmd run build` from `frontend`
- Manual demo: register or sign in with the seeded user, complete onboarding,
  upload an observation, add a product, inspect ingredients, save a routine,
  request an AI review, then view progress and safety results.

## Deployment plan

Use Docker Compose for a self-hosted demonstration. Copy `.env.example` to
`.env`, set a unique `JWT_SECRET`, optionally set `LLM_API_KEY`, and run
`docker compose up --build`. A production deployment should use HTTPS, a
managed MongoDB instance, provider-managed secrets, restricted CORS origins,
and durable object storage for uploads.

## Known research boundaries

The current vision module is a deterministic visible-feature baseline, not a
clinically validated diagnostic model. OCR has a deterministic fallback when a
native OCR engine is unavailable. Retrieval uses the modular local vector
store; a production/research upgrade can substitute ChromaDB without changing
router contracts. These boundaries must be stated in the academic presentation.
