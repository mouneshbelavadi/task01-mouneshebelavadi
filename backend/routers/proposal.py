from fastapi import APIRouter
from models.schemas import ProposalRequest
from groq import Groq
from config import GROQ_API_KEY
import json

router = APIRouter()
client = Groq(api_key=GROQ_API_KEY)

@router.post("/generate")
async def generate_proposal(request: ProposalRequest):
    prompt = f"""
    You are an expert luxury travel planner. Based on the following notes, generate a structured travel proposal.
    Travel Type: {request.travel_type}
    Budget Tier: {request.budget_tier}
    Raw Notes: {request.raw_notes}
    
    Respond ONLY with a valid JSON object matching this structure exactly:
    {{
      "proposal": {{
        "executive_summary": "string",
        "destination_highlights": "string",
        "accommodation": "string",
        "experiences": "string",
        "logistics": "string",
        "investment_range": {{
          "comfort": "string",
          "luxury": "string",
          "ultra": "string"
        }},
        "why_advisor": "string"
      }}
    }}
    """
    
    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.7,
            response_format={"type": "json_object"}
        )
        content = response.choices[0].message.content
        return json.loads(content)
    except Exception as e:
        return {"error": str(e)}
