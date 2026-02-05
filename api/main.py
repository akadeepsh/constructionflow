from fastapi import FastAPI, Request, BackgroundTasks
from pydantic import BaseModel
from typing import Optional, List, Dict

app = FastAPI(title="Construction SaaS MVP", version="1.0.0")

# --- DATA MODELS (Pydantic - Automatic Documentation) ---
class WhatsAppPayload(BaseModel):
    object: str
    entry: List[Dict]

class RFQCreate(BaseModel):
    buyer_phone: str
    raw_text: str

# --- ROUTES ---

@app.get("/")
def read_root():
    return {"status": "Construction SaaS API Online"}

@app.post("/webhooks/whatsapp")
async def receive_whatsapp(request: Request, background_tasks: BackgroundTasks):
    """
    Ingest WhatsApp messages. 
    Using BackgroundTasks to ensure we return 200 OK to Meta instantly.
    """
    data = await request.json()
    
    # Extract logic (Mocked for MVP)
    try:
        message_body = data['entry'][0]['changes'][0]['value']['messages'][0]['text']['body']
        sender_phone = data['entry'][0]['changes'][0]['value']['messages'][0]['from']
        
        print(f"Ingesting Request from {sender_phone}: {message_body}")
        
       
        
    except KeyError:
        return {"status": "ignored - no text body"}

    return {"status": "processed"}