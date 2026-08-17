from fastapi import APIRouter
from app.rag.rag_service import RAGService
from app.schemas.all_schemas import RAGQueryRequest, RAGQueryResponse

router = APIRouter(prefix="/rag", tags=["RAG Knowledge Base"])

@router.post("/query", response_model=RAGQueryResponse)
async def query_knowledge_base(req: RAGQueryRequest):
    chunks = RAGService.retrieve(query=req.query, top_k=req.top_k, category=req.category)
    return RAGQueryResponse(query=req.query, results=chunks)
