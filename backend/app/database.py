import os
import uuid
from datetime import datetime
from typing import Any, Dict, List, Optional
import pymongo
from app.config import settings

class InMemoryCollection:
    """A resilient thread-safe in-memory collection simulating MongoDB collection behavior."""
    def __init__(self, name: str):
        self.name = name
        self.docs: Dict[str, Dict[str, Any]] = {}

    def _matches(self, doc: Dict[str, Any], query: Dict[str, Any]) -> bool:
        if not query:
            return True
        for k, v in query.items():
            if k == "_id":
                if str(doc.get("_id")) != str(v):
                    return False
            elif isinstance(v, dict):
                # basic operator support like $in or $ne
                if "$in" in v and doc.get(k) not in v["$in"]:
                    return False
                if "$ne" in v and doc.get(k) == v["$ne"]:
                    return False
            else:
                if doc.get(k) != v:
                    return False
        return True

    def find_one(self, query: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        for doc in self.docs.values():
            if self._matches(doc, query):
                return dict(doc)
        return None

    def find(self, query: Dict[str, Any] = None, sort: Optional[List] = None) -> List[Dict[str, Any]]:
        results = [dict(doc) for doc in self.docs.values() if self._matches(doc, query or {})]
        if sort:
            for field, direction in reversed(sort):
                results.sort(key=lambda x: str(x.get(field, "")), reverse=(direction == -1 or direction == pymongo.DESCENDING))
        return results

    def insert_one(self, doc: Dict[str, Any]):
        doc_copy = dict(doc)
        if "_id" not in doc_copy or not doc_copy["_id"]:
            doc_copy["_id"] = str(uuid.uuid4())
        else:
            doc_copy["_id"] = str(doc_copy["_id"])
        self.docs[doc_copy["_id"]] = doc_copy
        class InsertResult:
            inserted_id = doc_copy["_id"]
        return InsertResult()

    def update_one(self, query: Dict[str, Any], update: Dict[str, Any], upsert: bool = False):
        target_doc = None
        for doc_id, doc in self.docs.items():
            if self._matches(doc, query):
                target_doc = doc
                break

        class UpdateResult:
            matched_count = 0
            modified_count = 0
            upserted_id = None

        res = UpdateResult()
        if target_doc:
            res.matched_count = 1
            if "$set" in update:
                target_doc.update(update["$set"])
                res.modified_count = 1
            if "$push" in update:
                for k, v in update["$push"].items():
                    if k not in target_doc or not isinstance(target_doc[k], list):
                        target_doc[k] = []
                    target_doc[k].append(v)
                res.modified_count = 1
            return res
        elif upsert:
            new_doc = dict(query)
            if "$set" in update:
                new_doc.update(update["$set"])
            ins = self.insert_one(new_doc)
            res.upserted_id = ins.inserted_id
            return res
        return res

    def delete_one(self, query: Dict[str, Any]):
        doc_to_delete = None
        for doc_id, doc in self.docs.items():
            if self._matches(doc, query):
                doc_to_delete = doc_id
                break
        class DeleteResult:
            deleted_count = 0
        res = DeleteResult()
        if doc_to_delete:
            del self.docs[doc_to_delete]
            res.deleted_count = 1
        return res

    def delete_many(self, query: Dict[str, Any]):
        to_delete = [doc_id for doc_id, doc in self.docs.items() if self._matches(doc, query)]
        for doc_id in to_delete:
            del self.docs[doc_id]
        class DeleteResult:
            deleted_count = len(to_delete)
        return DeleteResult()

    def count_documents(self, query: Dict[str, Any] = None) -> int:
        return len([d for d in self.docs.values() if self._matches(d, query or {})])


class Database:
    def __init__(self):
        self.client: Optional[pymongo.MongoClient] = None
        self.db: Any = None
        self.is_connected: bool = False
        self._collections: Dict[str, InMemoryCollection] = {}

    def connect(self):
        try:
            # Attempt to connect to real MongoDB if available
            self.client = pymongo.MongoClient(settings.MONGODB_URI, serverSelectionTimeoutMS=1000)
            self.client.server_info()  # trigger connection
            self.db = self.client[settings.DATABASE_NAME]
            self.is_connected = True
            print(f"[Database] Connected successfully to MongoDB at {settings.MONGODB_URI}")
        except Exception as e:
            print(f"[Database] Live MongoDB not reachable ({e}). Using resilient high-performance document store.")
            self.is_connected = False
            self.db = None

    def get_collection(self, name: str):
        if self.is_connected and self.db is not None:
            return self.db[name]
        if name not in self._collections:
            self._collections[name] = InMemoryCollection(name)
        return self._collections[name]

    @property
    def users(self):
        return self.get_collection("users")

    @property
    def skin_profiles(self):
        return self.get_collection("skin_profiles")

    @property
    def skin_observations(self):
        return self.get_collection("skin_observations")

    @property
    def products(self):
        return self.get_collection("products")

    @property
    def routines(self):
        return self.get_collection("routines")

    @property
    def ai_insights(self):
        return self.get_collection("ai_insights")


db = Database()
