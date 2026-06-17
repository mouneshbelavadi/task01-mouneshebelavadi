from fastapi import APIRouter
from models.schemas import SecurityRequest
from services.input_classifier import classify_input

router = APIRouter()

@router.post("/classify")
async def classify_message(request: SecurityRequest):
    result = classify_input(request.message)
    return result
