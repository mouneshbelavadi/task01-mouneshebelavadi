from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from models.schemas import ChatRequest
from services.groq_service import stream_consultant_response
from services.output_validator import validate_output
from prompts.system_prompt import ELARA_SYSTEM_PROMPT
from prompts.few_shot_examples import FEW_SHOT_MESSAGES

router = APIRouter()

@router.post("/stream")
async def chat_stream(request: ChatRequest):
    
    async def event_generator():
        messages = list(FEW_SHOT_MESSAGES)
        if hasattr(request, 'history') and request.history:
            for msg in request.history:
                messages.append({"role": msg.role, "content": msg.content})
        messages.append({"role": "user", "content": request.message})
        
        full_response = ""
        is_safe = True
        
        try:
            for chunk in stream_consultant_response(messages, ELARA_SYSTEM_PROMPT):
                # Using SSE format
                # Replace newlines with something safe or just send properly
                # Typically data: <payload>\n\n
                # We need to make sure we escape newlines in chunk if needed, but simple chunks usually work
                # if we wrap in json.
                import json
                payload = json.dumps({"delta": chunk})
                yield f"data: {payload}\n\n"
                full_response += chunk
                
            # Post-validation
            if not validate_output(full_response):
                fallback = json.dumps({"delta": "\n\n[Allow me a moment to refine my response for you.]"})
                yield f"data: {fallback}\n\n"
                
        except Exception as e:
             error_payload = json.dumps({"error": str(e)})
             yield f"data: {error_payload}\n\n"
             
    return StreamingResponse(event_generator(), media_type="text/event-stream")
