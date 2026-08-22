from sqlalchemy import Column, Integer, String, ARRAY, JSON
from .database import Base

class User(Base):
    __tablename__ = "users"
    id       = Column(Integer, primary_key=True, index=True)
    name     = Column(String, nullable=False)
    email    = Column(String, unique=True, nullable=False)
    password = Column(String, nullable=False)
    role     = Column(String, default="student")

class Profile(Base):
    __tablename__ = "profiles"
    id        = Column(Integer, primary_key=True, index=True)
    user_id   = Column(Integer, nullable=False, unique=True)
    goals     = Column(ARRAY(String), default=[])
    interests = Column(ARRAY(String), default=[])
    evidence  = Column(JSON, default={})
    avatar    = Column(String, nullable=True)  # relative path to uploaded file
