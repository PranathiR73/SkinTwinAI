# RAG Knowledge Pipeline Specification

```text
Knowledge Base Docs (Markdown)
             ↓
     Document Chunking (H2)
             ↓
  Vector Embeddings (128-dim)
             ↓
      ChromaDB Indexing
             ↓
   Top-K Similarity Retrieval
             ↓
     Prompt Context Injection
             ↓
      LLM Grounded Response
```

## Knowledge Categories
- `ingredients/`: Niacinamide, Hyaluronic Acid, Salicylic Acid, Retinoids, Ceramides, Vitamin C, Centella Asiatica, Azelaic Acid.
- `skincare_basics/`: Stratum corneum biology, brick-and-mortar lipid architecture, classification of 5 skin types.
- `cleansing/`: Acid mantle preservation (pH 4.5 - 5.5), double cleansing protocols.
- `moisturizing/`: Humectants, emollients, and occlusives mechanics.
- `sunscreen/`: UVA/UVB spectrum photoprotection, SPF 30+ daily standards.
- `routine_guidelines/`: AM defense vs PM renewal, molecular viscosity layering order.
- `safety/`: Patch testing protocol, sensitivity management, contraindications.
- `faq/`: Purging vs breakouts differentiation, Vitamin C + Niacinamide synergies.

## Chunk Metadata Schema
```json
{
  "document_id": "niacinamide",
  "chunk_id": "niacinamide_chunk_1",
  "title": "Niacinamide (Vitamin B3) - Overview & Biochemical Role",
  "category": "ingredients",
  "content": "...",
  "source": "SkinTwin Knowledge Base (ingredients/niacinamide.md)",
  "version": "1.0"
}
```
