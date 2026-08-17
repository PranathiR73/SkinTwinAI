import os
import glob
import re
from typing import List, Dict, Any
from app.config import settings
from app.rag.vector_store import vector_store

def clean_markdown(text: str) -> str:
    # Keep headers and structure but remove excessive blank lines
    return re.sub(r'\n{3,}', '\n\n', text).strip()

def chunk_markdown_file(file_path: str) -> List[Dict[str, Any]]:
    with open(file_path, 'r', encoding='utf-8') as f:
        raw_text = f.read()

    rel_path = os.path.relpath(file_path, settings.KNOWLEDGE_BASE_DIR)
    category = os.path.dirname(rel_path).replace('\\', '/') or "general"
    filename = os.path.basename(file_path)
    doc_id = filename.replace('.md', '')
    
    # Extract title from first markdown header
    title_match = re.search(r'^#\s+(.+)$', raw_text, re.MULTILINE)
    main_title = title_match.group(1) if title_match else doc_id.replace('_', ' ').title()
    
    # Split by H2 headers
    sections = re.split(r'\n(?=##\s+)', raw_text)
    chunks = []
    
    for idx, sec in enumerate(sections):
        sec_clean = clean_markdown(sec)
        if not sec_clean:
            continue
            
        # Determine section title
        sec_title_match = re.search(r'^##\s+(.+)$', sec_clean, re.MULTILINE)
        section_title = f"{main_title} - {sec_title_match.group(1)}" if sec_title_match else main_title
        
        chunks.append({
            "document_id": doc_id,
            "chunk_id": f"{doc_id}_chunk_{idx+1}",
            "title": section_title,
            "category": category,
            "content": sec_clean,
            "source": f"SkinTwin Knowledge Base ({category}/{filename})",
            "version": "1.0"
        })
        
    return chunks

def ingest_knowledge_base():
    """Ingests and indexes all curated skincare markdown documents into the vector store."""
    pattern = os.path.join(settings.KNOWLEDGE_BASE_DIR, "**", "*.md")
    files = glob.glob(pattern, recursive=True)
    
    all_chunks: List[Dict[str, Any]] = []
    for file_path in files:
        chunks = chunk_markdown_file(file_path)
        all_chunks.extend(chunks)
        
    vector_store.clear()
    vector_store.add_documents(all_chunks)
    print(f"[RAG Ingestion] Successfully parsed {len(files)} files into {len(all_chunks)} vector knowledge chunks.")
    return len(all_chunks)

if __name__ == "__main__":
    count = ingest_knowledge_base()
    print(f"Ingestion complete: {count} chunks indexed.")
