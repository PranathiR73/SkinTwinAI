import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.database import db

client = TestClient(app)

def test_health_check():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

def test_login_demo_user():
    from app.utils.seed_data import seed_database
    seed_database()
    # Login with seeded demo user
    response = client.post("/api/auth/login", json={
        "email": "pranathi@example.com",
        "password": "password123"
    })
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["user"]["email"] == "pranathi@example.com"
    assert data["user"]["name"] == "Pranathi"

def test_register_and_get_me():
    new_email = "testuser_auto@example.com"
    # Ensure clean state
    db.users.delete_one({"email": new_email})
    
    reg_res = client.post("/api/auth/register", json={
        "name": "Test User",
        "email": new_email,
        "password": "securepassword123"
    })
    assert reg_res.status_code == 200
    token = reg_res.json()["access_token"]
    
    # Test protected /me
    me_res = client.get("/api/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert me_res.status_code == 200
    assert me_res.json()["email"] == new_email
