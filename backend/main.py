from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from schemas import ChatRequest
from agent import run_hcp_agent
from database import Base, engine
from tools import voice_ai_summary_tool
from tools import voice_ai_summary_tool, ai_readout_summary_tool

# Initialize Database
Base.metadata.create_all(bind=engine)

app = FastAPI()

# Enable CORS for Frontend Communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global State for the Demo CRM Form
current_form_data = {
    "hcp_name": "",
    "interaction_type": "Meeting",
    "date": "",
    "time": "",
    "attendees": "",
    "topics_discussed": "",
    "materials_shared": "",
    "samples_distributed": "",
    "sentiment": "",
    "outcomes": "",
    "follow_up_actions": "",
    "ai_suggestions": []
}

@app.post("/process-chat")
def process_chat(req: ChatRequest):
    """Primary route for the LangGraph agent to log or edit interactions."""
    global current_form_data

    # Pass the prompt and the current state to the agent
    result = run_hcp_agent(req.prompt, current_form_data)
    
    # Update the global state with the agent's findings
    current_form_data = result["updated_form"]

    return result

@app.post("/voice-summary")
def voice_summary():
    """Explicitly triggers the Voice AI Summary tool to polish existing text fields."""
    global current_form_data

    # Convert current state to string context for the LLM
    raw_context = str(current_form_data)

    # Invoke the Voice AI Summary Tool
    summary = voice_ai_summary_tool.invoke({
        "user_prompt": raw_context
    })

    # Update only the narrative fields while preserving original values if tool returns empty
    current_form_data["topics_discussed"] = summary.get("topics_discussed", current_form_data["topics_discussed"])
    current_form_data["outcomes"] = summary.get("outcomes", current_form_data["outcomes"])
    current_form_data["follow_up_actions"] = summary.get("follow_up_actions", current_form_data["follow_up_actions"])

    return {
        "updated_form": current_form_data,
        "agent_message": "AI Voice Summary Tool executed successfully. Narrative fields have been professionally polished."
    }

@app.post("/generate-audio-summary")
def generate_audio_summary():
    global current_form_data

    spoken_summary = ai_readout_summary_tool.invoke({
        "form_data": str(current_form_data)
    })

    return {
        "spoken_summary": spoken_summary
    }