from typing import List, Dict, Any, Optional
from app.rag.vector_store import vector_store
from app.schemas.all_schemas import RAGDocumentChunk

class RAGService:
    """
    RAG Service for Grounded Skincare Knowledge Retrieval.
    Ensures AI responses are firmly grounded in evidence-backed dermatological guidelines.
    """
    
    @classmethod
    def retrieve(cls, query: str, top_k: int = 4, category: Optional[str] = None) -> List[RAGDocumentChunk]:
        return vector_store.similarity_search(query=query, top_k=top_k, category=category)

    @classmethod
    def build_context(cls, documents: List[RAGDocumentChunk]) -> str:
        if not documents:
            return "No specific documents found in the current knowledge base."
            
        context_parts = []
        for i, doc in enumerate(documents):
            context_parts.append(
                f"[Source {i+1}: {doc.title} ({doc.source})]\n{doc.content}"
            )
            
        return "\n\n---\n\n".join(context_parts)

    @classmethod
    def get_source_titles(cls, documents: List[RAGDocumentChunk]) -> List[str]:
        return [f"{doc.title} ({doc.source})" for doc in documents]
