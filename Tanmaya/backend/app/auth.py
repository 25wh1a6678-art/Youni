import os
from datetime import datetime, timedelta
from google.oauth2 import id_token
from google.auth.transport import requests as grequests
from jose import jwt

GOOGLE_CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID")
JWT_SECRET = os.getenv("JWT_SECRET")
ALGORITHM = "HS256"

def verify_google_token(token: str) -> dict:
    return id_token.verify_oauth2_token(token, grequests.Request(), GOOGLE_CLIENT_ID)

def create_jwt(data: dict) -> str:
    payload = data | {"exp": datetime.utcnow() + timedelta(days=7)}
    return jwt.encode(payload, JWT_SECRET, algorithm=ALGORITHM)

def decode_jwt(token: str) -> dict:
    return jwt.decode(token, JWT_SECRET, algorithms=[ALGORITHM])
