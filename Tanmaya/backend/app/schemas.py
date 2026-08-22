from pydantic import BaseModel
from typing import Any

class GoogleAuthRequest(BaseModel):
    token: str  # Google ID token from frontend

class AuthResponse(BaseModel):
    access_token: str
    user_id: int
    name: str
    email: str

class EvidenceUpdate(BaseModel):
    module: str   # e.g. "skill_intelligence", "academic"
    data: Any     # free-form payload from that module
