from pydantic import BaseModel
from typing import Optional

class ClientProfile(BaseModel):
    type: str
    lifetime_value: Optional[float] = None

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    session_id: str
    message: str
    history: Optional[list[ChatMessage]] = []
    client_profile: Optional[ClientProfile] = None

class ProposalRequest(BaseModel):
    raw_notes: str
    travel_type: str
    budget_tier: str

class SecurityRequest(BaseModel):
    message: str
