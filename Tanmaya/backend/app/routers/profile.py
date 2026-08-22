from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
from typing import List
import os, uuid, shutil
from ..database import get_db
from ..models import User, Profile
from ..dependencies import get_current_user
from ..schemas import EvidenceUpdate

router = APIRouter(prefix="/profile", tags=["profile"])

UPLOAD_DIR = os.path.join(os.path.dirname(__file__), "../../uploads")
ALLOWED_TYPES = {"image/jpeg", "image/jpg", "image/png"}
MAX_SIZE = 5 * 1024 * 1024  # 5 MB

@router.get("/me")
def get_profile(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = db.query(Profile).filter(Profile.user_id == current_user.id).first()
    avatar_url = f"/uploads/{profile.avatar}" if profile and profile.avatar else None
    return {
        "id": current_user.id,
        "name": current_user.name,
        "email": current_user.email,
        "role": current_user.role,
        "goals": profile.goals if profile else [],
        "interests": profile.interests if profile else [],
        "evidence": profile.evidence if profile else {},
        "avatar": avatar_url,
    }

@router.put("/goals")
def update_goals(goals: List[str], current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = db.query(Profile).filter(Profile.user_id == current_user.id).first()
    profile.goals = goals
    db.commit()
    return {"goals": profile.goals}

@router.put("/interests")
def update_interests(interests: List[str], current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = db.query(Profile).filter(Profile.user_id == current_user.id).first()
    profile.interests = interests
    db.commit()
    return {"interests": profile.interests}

@router.post("/evidence")
def add_evidence(body: EvidenceUpdate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = db.query(Profile).filter(Profile.user_id == current_user.id).first()
    updated = dict(profile.evidence or {})
    updated[body.module] = body.data
    profile.evidence = updated
    db.commit()
    return {"evidence": profile.evidence}

@router.post("/avatar")
async def upload_avatar(file: UploadFile = File(...), current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(status_code=400, detail="Only JPG and PNG allowed")
    contents = await file.read()
    if len(contents) > MAX_SIZE:
        raise HTTPException(status_code=400, detail="File exceeds 5 MB")
    ext = file.filename.rsplit(".", 1)[-1].lower()
    filename = f"{current_user.id}_{uuid.uuid4().hex}.{ext}"
    os.makedirs(UPLOAD_DIR, exist_ok=True)
    with open(os.path.join(UPLOAD_DIR, filename), "wb") as f:
        f.write(contents)
    profile = db.query(Profile).filter(Profile.user_id == current_user.id).first()
    # delete old file
    if profile.avatar:
        old = os.path.join(UPLOAD_DIR, profile.avatar)
        if os.path.exists(old):
            os.remove(old)
    profile.avatar = filename
    db.commit()
    return {"avatar": f"/uploads/{filename}"}

@router.delete("/avatar")
def remove_avatar(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = db.query(Profile).filter(Profile.user_id == current_user.id).first()
    if profile.avatar:
        old = os.path.join(UPLOAD_DIR, profile.avatar)
        if os.path.exists(old):
            os.remove(old)
        profile.avatar = None
        db.commit()
    return {"avatar": None}
