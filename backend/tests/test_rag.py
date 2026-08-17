import pytest
from app.rag.ingest import ingest_knowledge_base
from app.rag.rag_service import RAGService

def test_rag_ingestion_and_retrieval():
    chunk_count = ingest_knowledge_base()
    assert chunk_count > 10
    
    # Query for niacinamide
    results = RAGService.retrieve("What does Niacinamide do for barrier health?", top_k=3)
    assert len(results) > 0
    top_titles = [r.title.lower() for r in results]
    assert any("niacinamide" in t or "barrier" in t for t in top_titles)
    
    # Context construction
    context = RAGService.build_context(results)
    assert "Source" in context
    assert len(context) > 50
