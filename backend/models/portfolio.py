from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
import uuid

# Hero Section Model
class Hero(BaseModel):
    name: str
    title: str
    subtitle: str
    profileImage: str

# Contact Information Model
class Contact(BaseModel):
    email: str
    phone: str
    linkedin: str

# About Section Model
class About(BaseModel):
    description: str
    contact: Contact

# Complete Portfolio Model
class Portfolio(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    hero: Hero
    about: About
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

# Skills Model
class Skills(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    languages: List[str]
    backend: List[str]
    frontend: List[str]
    frameworks: List[str]
    database: List[str]
    created_at: datetime = Field(default_factory=datetime.utcnow)

# Experience Model
class Experience(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    company: str
    period: str
    achievements: List[str]
    created_at: datetime = Field(default_factory=datetime.utcnow)

# Case Study Model
class CaseStudy(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    summary: str
    tech: List[str]
    image: str
    description: str
    features: List[str]
    technicalHighlights: List[str]
    outcomes: List[str]
    created_at: datetime = Field(default_factory=datetime.utcnow)

# Project Model (for grid display)
class Project(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    tech: List[str]
    image: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

# Contact Form Submission Model
class ContactMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    message: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    status: str = Field(default="new")  # new, read, replied

# Request Models for API endpoints
class ContactMessageCreate(BaseModel):
    name: str
    email: str
    message: str