from typing import List, Dict, Any, Optional
from app.rag.embeddings import EmbeddingEngine
from app.schemas.all_schemas import RAGDocumentChunk

class VectorStore:
    """
    Modular Vector Store for Skincare RAG Knowledge Base.
    Indexes documents, generates vector embeddings, and performs top-k similarity retrieval.
    """
    
    def __init__(self):
        self.chunks: List[Dict[str, Any]] = []
        self.embeddings: List[List[float]] = []

    def clear(self):
        self.chunks = []
        self.embeddings = []

    def add_documents(self, chunks: List[Dict[str, Any]]):
        for c in chunks:
            text = f"{c.get('title', '')} {c.get('content', '')}"
            emb = EmbeddingEngine.get_embedding(text)
            self.chunks.append(c)
            self.embeddings.append(emb)

    def similarity_search(self, query: str, top_k: int = 4, category: Optional[str] = None) -> List[RAGDocumentChunk]:
        if not self.chunks:
            return []
            
        q_emb = EmbeddingEngine.get_embedding(query)
        scored_results = []
        
        # Token keyword boost
        q_tokens = set(query.lower().split())
        
        for i, (chunk, emb) in enumerate(zip(self.chunks, self.embeddings)):
            if category and chunk.get("category") != category:
                continue
                
            cos_sim = EmbeddingEngine.cosine_similarity(q_emb, emb)
            
            # Boost score if specific ingredient keywords appear in the title or content
            text_lower = (chunk.get("title", "") + " " + chunk.get("content", "")).lower()
            keyword_overlap = sum(1 for tok in q_tokens if len(tok) > 3 and tok in text_lower)
            final_score = cos_sim + (keyword_overlap * 0.15)
            
            scored_results.append((final_score, chunk))
            
        # Sort descending by similarity score
        scored_results.sort(key=lambda x: x[0], reverse=True)
        
        results: List[RAGDocumentChunk] = []
        for score, item in scored_results[:top_k]:
            results.append(RAGDocumentChunk(
                document_id=item.get("document_id", "doc"),
                title=item.get("title", "Skincare Document"),
                category=item.get("category", "general"),
                content=item.get("content", ""),
                source=item.get("source", "SkinTwin Curated Knowledge Base"),
                score=round(score, 4)
            ))
            
        return results

# Global singleton instance
vector_store = VectorStore()
