from groq import Groq
import os
from config import GROQ_API_KEY

client = Groq(api_key=GROQ_API_KEY)

def stream_consultant_response(messages: list, system_prompt: str):
    stream = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "system", "content": system_prompt}] + messages,
        stream=True,
        temperature=0.7,
        max_tokens=1024,
    )
    for chunk in stream:
        delta = chunk.choices[0].delta.content
        if delta:
            yield delta
