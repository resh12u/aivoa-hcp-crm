# Aivoa AI-First CRM HCP Module – Log Interaction Screen

An AI-first Healthcare Professional (HCP) CRM interaction logging module built as part of the Aivoa.ai Full Stack AI Developer Assignment.

This project demonstrates how a pharmaceutical/healthcare field representative can log HCP interactions conversationally using an AI assistant instead of manually filling CRM forms.

The left-side CRM interaction form is fully AI-controlled and auto-populated through LangGraph agent tools operating from the right-side conversational assistant.

---

## 🚀 Core Objective

Traditional CRM systems force field representatives to manually enter repetitive structured data.

This project reimagines the process with an **AI-First Interaction Logging Workflow** where:

- User describes the doctor/HCP meeting naturally
- LangGraph agent interprets the intent
- LLM tools extract and structure CRM data
- Form fields are automatically populated
- AI can edit existing records conversationally
- AI validates bad inputs
- AI generates spoken interaction summaries

---

## 🧠 Tech Stack Used

### Frontend
- React + Vite
- Redux Toolkit
- Tailwind CSS

### Backend
- FastAPI (Python)
- LangGraph Tool Routing
- LangChain + Groq LLM Integration (`llama-3.3-70b-versatile`)

### Database
- SQLite (Postgres/MySQL compatible architecture)

### AI Model
- Groq Cloud LLM API

---

## 🛠 LangGraph AI Tools Implemented

### 1. Log Interaction Tool
Extracts structured HCP interaction data from natural language prompts and fills the CRM form automatically.

### 2. Edit Interaction Tool
Allows conversational correction of already logged interactions while maintaining semantic consistency across dependent fields.

### 3. Validation Tool
Rejects invalid or meaningless inputs and requests proper HCP interaction context.

### 4. Suggest Follow-up Tool
Generates intelligent AI follow-up recommendations for next engagement planning.

### 5. AI Readout Summary Tool
Generates an auditory spoken summary of the logged CRM interaction.

### 6. Voice AI Summary Tool (Optional Enhancement)
Provides polished AI-generated CRM summarization for discussion outcomes.

---

## 💡 Key Product Features

- Split-screen enterprise CRM dashboard
- AI-only form control (manual form typing disabled)
- Conversational HCP logging
- Conversational record editing
- AI validation gate
- LangGraph execution trace visibility
- AI spoken summary confirmation
- Follow-up recommendation generation

---

## ⚙️ How to Run the Project

---

### Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
### 🔑 Environment Variable
```env
Create a backend `.env` file and place your Groq API credential there.
```
### Sample Test Prompt
```
Today I met Dr. Smith at Apollo Clinic along with nurse Anna. We discussed Product X efficacy and dosage compliance. Dr. Smith showed positive interest. Shared brochures and 5 sample kits. Need to schedule a follow up discussion next Monday.
```
### Sample test edit
```
Sorry, the doctor name was actually Dr. John and the sentiment was negative.
```
### 🧭 LangGraph Agent Flow
```
User Prompt
↓
Validation Tool
↓
Intent Routing
↓
Log/Edit Tool Execution
↓
Summary + Follow-up Tool
↓
Redux Form Synchronization
↓
AI Spoken Summary Generation
```

### 📌 Assignment Understanding
#### This assignment was approached not as a simple CRUD form, but as an AI-native enterprise workflow where the conversational assistant acts as the controller of CRM state.

#### The primary focus was:
```
AI-first interaction capture
agentic tool orchestration
full stack synchronization
enterprise healthcare CRM usability
```
# 👨‍💻 Developed For

Aivoa.ai – Full Stack AI Developer (Fresher/Intern) Assignment


---

# ✅ ALSO CREATE `backend/requirements.txt`

Very important for professionalism.

Create file:

## `backend/requirements.txt`

```txt id="6w3v2m"
fastapi
uvicorn
sqlalchemy
python-dotenv
pydantic
langgraph
langchain
langchain-groq
groq
```
## Rishav Chand Ramola

