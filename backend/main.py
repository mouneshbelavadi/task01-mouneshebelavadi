from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import chat, proposal, security
from config import ALLOWED_ORIGINS

app = FastAPI(title="Autonomous Luxury Travel Consultant AI System")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat.router, prefix="/chat", tags=["chat"])
app.include_router(proposal.router, prefix="/proposal", tags=["proposal"])
app.include_router(security.router, prefix="/security", tags=["security"])

@app.get("/")
def read_root():
    return {"message": "Elara Backend API is running"}
