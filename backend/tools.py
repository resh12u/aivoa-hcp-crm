import json, re, os
from langchain_core.tools import tool
from langchain_groq import ChatGroq
from dotenv import load_dotenv

load_dotenv()

llm = ChatGroq(
    groq_api_key=os.getenv("GROQ_API_KEY"),
    model_name="llama-3.3-70b-versatile"
)

def clean_json_response(text):
    text = re.sub(r"```json|```", "", text).strip()
    match = re.search(r"\{.*\}", text, re.DOTALL)
    if match:
        return json.loads(match.group())
    return {}

@tool
def log_interaction_tool(user_prompt: str) -> dict:
    """Extract fresh interaction details from user natural language and return structured CRM JSON."""
    instruction = f"""
    You are a healthcare CRM extraction engine.

    Read the sales rep note and convert it into STRICT JSON only.

    Rules:
    - Infer intelligently from natural language.
    - If user says today/yesterday convert into readable text.
    - Default interaction_type = "Meeting"
    - attendees should contain rep and doctor if doctor exists.
    - topics_discussed should summarize the scientific/product discussion.
    - materials_shared should capture brochures/literature/leaflets if mentioned.
    - samples_distributed should capture sample quantity if mentioned.
    - sentiment must be exactly Positive or Neutral or Negative.
    - outcomes should summarize doctor response.
    - follow_up_actions should infer next action professionally.
    - ai_suggestions must contain exactly 3 strings.

    Output format:
    {{
      "hcp_name": "",
      "interaction_type": "",
      "date": "",
      "time": "",
      "attendees": "",
      "topics_discussed": "",
      "materials_shared": "",
      "samples_distributed": "",
      "sentiment": "",
      "outcomes": "",
      "follow_up_actions": "",
      "ai_suggestions": ["", "", ""]
    }}

    User note:
    {user_prompt}
    """
    response = llm.invoke(instruction).content
    return clean_json_response(response)

@tool
def edit_interaction_tool(current_data: str, user_prompt: str) -> dict:
    """Modify requested fields and intelligently reconcile all dependent CRM fields."""
    instruction = f"""
    You are editing an existing healthcare CRM interaction record.

    Existing record:
    {current_data}

    User correction:
    {user_prompt}

    Your job:
    1. Apply the user's requested corrections.
    2. Preserve all other useful information.
    3. VERY IMPORTANT: if corrected values affect other descriptive fields,
       update those fields too for semantic consistency.

    Example:
    - If doctor name changes, update attendees/outcomes/followup references.
    - If sentiment changes, adjust outcomes tone if needed.

    Return complete strict JSON only.

    {{
      "hcp_name": "",
      "interaction_type": "",
      "date": "",
      "time": "",
      "attendees": "",
      "topics_discussed": "",
      "materials_shared": "",
      "samples_distributed": "",
      "sentiment": "",
      "outcomes": "",
      "follow_up_actions": "",
      "ai_suggestions": ["", "", ""]
    }}
    """
    response = llm.invoke(instruction).content
    return clean_json_response(response)

@tool
def summarize_interaction_tool(user_prompt: str) -> str:
    """Generate concise professional meeting summary."""
    instruction = f"Give a concise professional healthcare CRM outcome summary for: {user_prompt}"
    return llm.invoke(instruction).content.strip()

@tool
def topic_summary_tool(user_prompt: str) -> str:
    """Generate a polished professional summary for Topics Discussed field."""
    instruction = f"""
    Convert this healthcare rep raw interaction note into one concise professional CRM discussion summary
    specifically for the 'Topics Discussed' field.

    Focus on:
    - products discussed
    - scientific points
    - dosage/efficacy/compliance
    - physician concerns/interests

    Keep it professional and concise.

    Input:
    {user_prompt}
    """
    return llm.invoke(instruction).content.strip()

@tool
def suggest_followup_tool(user_prompt: str) -> list:
    """Generate three intelligent pharma followup suggestions."""
    instruction = f"""
    Give exactly 3 short healthcare CRM follow up suggestions in JSON list format only for:
    {user_prompt}
    """
    response = llm.invoke(instruction).content
    try:
        response = re.sub(r"```json|```", "", response).strip()
        match = re.search(r"\[.*\]", response, re.DOTALL)
        if match:
            return json.loads(match.group())
    except:
        pass
    return [
        "Schedule scientific follow-up discussion",
        "Share detailed efficacy literature",
        "Plan next engagement with samples"
    ]

@tool
def validate_interaction_tool(user_prompt: str) -> str:
    """Validate whether the user prompt resembles a meaningful healthcare CRM interaction."""
    instruction = f"""
    You are validating whether this input is a genuine healthcare sales representative interaction note.

    A VALID note should generally contain:
    - a doctor/HCP/person name or meeting target
    - some meeting/discussion/interaction context
    - some healthcare/business relevant detail

    Random meaningless text, isolated names, unrelated words, or gibberish are INVALID.

    Input:
    {user_prompt}

    Reply only with VALID or INVALID.
    """
    return llm.invoke(instruction).content.strip().upper()

@tool
def voice_ai_summary_tool(user_prompt: str) -> dict:
    """Generate polished summaries for discussion, outcomes and follow-up."""
    instruction = f"""
    Convert this raw healthcare rep interaction note into strict JSON only.

    {{
      "topics_discussed": "",
      "outcomes": "",
      "follow_up_actions": ""
    }}

    topics_discussed = concise scientific discussion summary
    outcomes = physician response summary
    follow_up_actions = professional next step

    Input:
    {user_prompt}
    """
    response = llm.invoke(instruction).content
    return clean_json_response(response)

@tool
def ai_readout_summary_tool(form_data: str) -> str:
    """Generate a spoken AI verbal summary of the completed CRM interaction form."""
    instruction = f"""
    You are an AI CRM assistant.

    Read this completed healthcare interaction form and generate a short professional spoken verbal confirmation.

    Mention:
    - HCP name
    - sentiment
    - materials/samples if any
    - follow up action/time

    Make it sound like an assistant speaking to the user.

    Form Data:
    {form_data}
    """
    return llm.invoke(instruction).content.strip()