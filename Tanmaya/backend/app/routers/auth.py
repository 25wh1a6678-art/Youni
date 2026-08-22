from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import User, Profile
from ..auth import verify_google_token, create_jwt
from ..schemas import GoogleAuthRequest, AuthResponse

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/google", response_model=AuthResponse)
def google_login(body: GoogleAuthRequest, db: Session = Depends(get_db)):
    try:
        info = verify_google_token(body.token)
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid Google token")

    email = info["email"]
    name  = info.get("name", email)

    user = db.query(User).filter(User.email == email).first()
    if not user:
        user = User(name=name, email=email, password="", role="student")
        db.add(user)
        db.flush()
        db.add(Profile(user_id=user.id))
        db.commit()
        db.refresh(user)

    token = create_jwt({"user_id": user.id, "email": user.email, "role": user.role})
    return AuthResponse(access_token=token, user_id=user.id, name=user.name, email=user.email)
