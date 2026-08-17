# SkinTwin AI — REST API Reference

All endpoints are served under `/api` and return standardized JSON payloads.

## 1. Authentication
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register new user account & initialize SkinTwin | No |
| `POST` | `/api/auth/login` | Authenticate with email/password; returns JWT | No |
| `GET` | `/api/auth/me` | Fetch authenticated user profile | Yes |
| `POST` | `/api/auth/logout` | Invalidate active session token | Yes |

## 2. Digital Twin Profile
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/profile` | Retrieve user's baseline digital twin context | Yes |
| `PUT` | `/api/profile` | Update skin information, preferences, sensitivities | Yes |

## 3. Skin Analysis & Computer Vision
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/skin/analyze` | Upload photo, run 5-point quality check & characteristics | Yes |
| `GET` | `/api/skin/history` | Get chronological observation timeline | Yes |
| `GET` | `/api/skin/{id}` | Get single observation record | Yes |
| `DELETE` | `/api/skin/{id}` | Delete specific observation | Yes |

## 4. Product Shelf
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/products` | Get user's shelf products (supports `?category=`) | Yes |
| `POST` | `/api/products` | Add new product to personal shelf | Yes |
| `GET` | `/api/products/{id}` | Get product details by ID | Yes |
| `PUT` | `/api/products/{id}` | Update product information | Yes |
| `DELETE` | `/api/products/{id}` | Remove product from shelf | Yes |

## 5. Ingredients & OCR
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/ingredients/extract` | Extract ingredients from image label or text | No |
| `POST` | `/api/ingredients/explain` | Retrieve grounded ingredient monograph | No |

## 6. Daily Routine
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/routine` | Get active morning and night routines | Yes |
| `POST` | `/api/routine` | Save routine configurations | Yes |
| `PUT` | `/api/routine` | Update step ordering and instructions | Yes |

## 7. Generative AI & RAG Intelligence
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/ai/explain` | AI Routine Review & active synergy analysis | Yes |
| `POST` | `/api/ai/generate-routine` | Generate optimized, simplified routine | Yes |
| `POST` | `/api/ai/progress-report` | Longitudinal observation progress report | Yes |
| `POST` | `/api/ai/chat` | Grounded multi-turn conversational assistant | Yes |
| `POST` | `/api/rag/query` | Direct vector search in skincare knowledge base | No |

## 8. Safety & Privacy
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/safety/check` | Independent deterministic safety validation | Optional |
| `GET` | `/api/privacy/export` | Download full digital twin data JSON | Yes |
| `DELETE` | `/api/privacy/observations` | Erase all observation photos | Yes |
| `DELETE` | `/api/privacy/account` | Permanently delete user account and twin | Yes |
