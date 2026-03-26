# Project Structure & Folder Breakdown

Complete folder-by-folder explanation of what each folder contains and its purpose.

```
webrtc-whisper-web-app/
├── frontend/                    (React Web Application)
├── backend/                     (FastAPI Python Server)
└── README files                 (Documentation)
```

---

## 📁 ROOT FOLDER: `webrtc-whisper-web-app/`

**What It Contains:**
- Entire project (frontend + backend)
- Main documentation

**Files:**
- `README.md` - Instructions for running the app
- `TECHNICAL_EXPLANATION.md` - Detailed technical guide

**Use Case:**
- Root folder of the entire project
- Parent directory that holds everything

---

## 🎨 FRONTEND FOLDER: `webrtc-whisper-web-app/frontend/`

**What It Is:**
- React web application (user interface)
- Runs on browser at http://localhost:3000

**What It Contains:**

### 📦 `frontend/package.json`
**What:** Project configuration file
**Contains:**
- Project name: `webrtc-whisper-frontend`
- Dependencies: React, axios
- Scripts: start, build, test

**Why:** Tells npm what packages to install and how to run the app

**Use Case:** Managing project dependencies and build scripts

---

### 📂 `frontend/public/`

**What It Is:** Static files (don't change)

#### `public/index.html`
**What:** Main HTML page
**Contains:**
```html
<!DOCTYPE html>
<html>
  <head>
    <title>WebRTC Whisper Transcription web App</title>
  </head>
  <body>
    <div id="root"></div>  ← React renders here
  </body>
</html>
```

**Why:** Browser loads this first, then React fills the content

**Use Case:** Entry point for the web application

---

### 📂 `frontend/src/`

**What It Is:** Source code (the actual app code)

#### `src/index.js`
**What:** JavaScript entry point
**Contains:**
```javascript
import React from "react";
import App from "./App";
import ReactDOM from "react-dom";

// Renders React App to HTML element with id="root"
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
```

**Why:** Starts the React application

**Use Case:** Initialize React and link JavaScript to HTML

---

#### `src/App.js`
**What:** Main React component
**Contains:**
```javascript
import Recorder from "./components/Recorder";

function App() {
  return (
    <main>
      <h1>WebRTC Whisper Transcription</h1>
      <Recorder />
    </main>
  );
}
```

**Why:** Top-level component that includes all other components

**Use Case:** Main app layout and structure

---

#### `src/App.css`
**What:** Styling for the entire app
**Contains:**
- Colors (teal, green, white)
- Button styles
- Video container styles
- Textarea styles
- Responsive design for mobile/desktop

**Why:** Makes the app look beautiful

**Use Case:** All CSS styling for the web interface

---

### 📂 `frontend/src/components/`

**What It Is:** Reusable React components

#### `components/Recorder.js`
**What:** The main recording component
**Size:** About 150 lines of code

**What It Does:**
1. Gets camera/microphone access using WebRTC
2. Displays live video feed
3. Uses Web Speech API for real-time transcription
4. Handles button clicks
5. Manages state (isRecording, transcription text, errors)

**Key Functions:**
```javascript
startRealTimeTranscription() 
  → Starts browser speech recognition
  → Listens to microphone
  → Converts speech to text in real-time

startRecording()
  → Gets camera permission
  → Shows video feed
  → Starts speech recognition
  → Stops after 5 seconds

stopRealTimeTranscription()
  → Stops listening to microphone
  → Preserves final transcription
```

**Technologies Used:**
- React Hooks (useState, useRef, useMemo)
- Web Speech API (window.webkitSpeechRecognition)
- WebRTC (navigator.mediaDevices.getUserMedia)

**Use Case:** 
- Core component that handles all recording and transcription
- Manages user interactions
- Updates UI in real-time

---

## 🐍 BACKEND FOLDER: `webrtc-whisper-web-app/backend/`

**What It Is:**
- FastAPI server (Python application)
- Runs on http://127.0.0.1:8000
- Acts as a bridge between frontend and OpenAI Whisper API

**What It Contains:**

### 📄 `backend/main.py`
**What:** Main server code
**Size:** About 75 lines of code

**What It Does:**
1. Creates FastAPI server
2. Enables CORS (allows frontend to communicate)
3. Provides health check endpoint
4. Provides transcription endpoint (ready for Whisper API)

**Key Components:**

```python
# 1. Initialize FastAPI app
app = FastAPI(title="WebRTC Whisper Transcription API")

# 2. Enable CORS (allows localhost:3000 to access backend)
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:3000"])

# 3. Health Check Endpoint
@app.get("/")
def health_check():
    return {"status": "ok", "model": "whisper-1"}

# 4. Transcription Endpoint (Optional - ready for Whisper API)
@app.post("/transcribe")
async def transcribe_audio(file: UploadFile):
    # Receives audio file from frontend
    # Can send to OpenAI Whisper API
    # Returns transcribed text
```

**Technologies Used:**
- FastAPI (Python web framework)
- Python 3.13
- OpenAI SDK (for Whisper API when billing is enabled)
- python-multipart (for handling file uploads)
- python-dotenv (for environment variables)

**Use Case:**
- Acts as server that receives requests from frontend
- Can process audio files
- Can communicate with OpenAI Whisper API
- Returns results back to frontend

---

### 📦 `backend/requirements.txt`
**What:** Python dependencies list
**Contains:**
```
fastapi==0.115.12
uvicorn==0.34.0
python-multipart==0.0.20
openai==1.68.2
python-dotenv==1.1.0
```

**Why:** Tells Python what packages to install

**What Each Package Does:**
1. **fastapi** - Web framework for building APIs
2. **uvicorn** - Server that runs FastAPI
3. **python-multipart** - Handles file uploads
4. **openai** - Python SDK for OpenAI Whisper API
5. **python-dotenv** - Loads environment variables from .env

**Use Case:**
- Package management
- Dependency installation
- Version control

---

### 📄 `backend/.env`
**What:** Environment variables (secret settings)
**Contains:**
```
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxx
OPENAI_TRANSCRIPTION_MODEL=whisper-1
```

**Why:** 
- Stores API keys securely
- Never commit to GitHub
- Different for each environment

**Use Case:**
- Store sensitive information (API keys)
- Configuration settings
- Security (keeps secrets out of code)

---

### 📄 `backend/.env.example`
**What:** Template for .env file
**Contains:**
```
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_TRANSCRIPTION_MODEL=gpt-4o-mini-transcribe
```

**Why:** Shows what variables are needed

**Use Case:**
- Documentation
- Shows others what to configure
- Safe to commit to GitHub (no real secrets)

---

### 📂 `backend/.venv/`
**What:** Virtual environment (Python packages folder)
**Contains:** All installed Python packages

**Why:** Isolates project dependencies from system Python

**Use Case:**
- Keeps project packages separate
- Prevents conflicts with other projects
- Created automatically with `python -m venv .venv`

---

## 📊 QUICK REFERENCE TABLE

| Folder | Purpose | Technology | Use Case |
|--------|---------|-----------|----------|
| `frontend/` | User interface | React | Display UI and handle user interactions |
| `frontend/public/` | Static HTML | HTML | Main page of web app |
| `frontend/src/` | React components | JavaScript/React | Application logic |
| `frontend/src/components/` | Reusable UI parts | React | Camera, transcription handling |
| `frontend/src/components/Recorder.js` | Main recorder | React + Web APIs | Record video/audio, real-time transcription |
| `backend/` | Server | FastAPI/Python | Handle requests, process audio |
| `backend/main.py` | Server logic | Python | API endpoints, business logic |
| `backend/.env` | Configuration | Plain text | Store API keys securely |

---

## 🔀 DATA FLOW BETWEEN FOLDERS

```
User Opens Browser
        ↓
Loads frontend/public/index.html
        ↓
Runs frontend/src/index.js
        ↓
Loads frontend/src/App.js (main app)
        ↓
Loads frontend/src/components/Recorder.js (recording interface)
        ↓
User clicks "Start Recording"
        ├→ WebRTC accesses camera (frontend)
        ├→ Web Speech API listens to microphone (frontend)
        └→ Text generated and displayed (frontend)
        ↓
[Optional] Send audio to backend
        ↓
backend/main.py receives request
        ↓
Load API key from backend/.env
        ↓
Send to OpenAI Whisper API
        ↓
Receive transcription
        ↓
Return JSON response to frontend
        ↓
Display on screen
```

---

## 🎓 EXPLANATION FOR YOUR TEACHER

### **Frontend Folder (`frontend/`)**

**What It Is:** The website that user sees and interacts with

**Key Files:**
- `public/index.html` - The actual HTML page
- `src/App.js` - Main app structure
- `src/App.css` - Styling (colors, buttons, layout)
- `src/components/Recorder.js` - Recording functionality
- `package.json` - Project configuration

**Technologies:**
- React (JavaScript framework)
- Web Speech API (browser's speech recognition)
- WebRTC (browser's camera access)
- CSS (styling)

**What It Does:**
1. Shows a button to start recording
2. Displays camera feed of user
3. Captures speech and converts to text in real-time
4. Displays text on screen

**Analogy:** Think of it as the "face" of the application - what users see and interact with

---

### **Backend Folder (`backend/`)**

**What It Is:** The server that runs in the background

**Key Files:**
- `main.py` - Server code
- `requirements.txt` - List of packages needed
- `.env` - API keys (kept secret)

**Technologies:**
- FastAPI (Python framework for building servers)
- Python 3.13
- OpenAI Whisper API (professional speech recognition)

**What It Does:**
1. Listens for requests from frontend
2. Can receive audio files
3. Can process them with AI
4. Sends results back to frontend

**Analogy:** Think of it as the "brain" of the application - processes data and makes decisions

---

### **Why We Need Both**

**Frontend (frontend/):**
- ✅ User interface
- ✅ Captures camera/microphone
- ✅ Real-time transcription (fast, free)
- ✅ Runs in browser

**Backend (backend/):**
- ✅ Server/API
- ✅ Process audio files
- ✅ Connect to professional services
- ✅ Handle more complex operations

**Together:**
- Frontend shows UI and captures data
- Backend processes data and returns results
- They communicate via HTTP (web requests)

---

## 📋 FOLDER CHECKLIST FOR YOUR PRESENTATION

**Show your teacher these folders:**

### ✅ **Frontend Folder** (`frontend/`)
Say: "This is the React web application. Inside you'll find:"
- `public/` - The HTML page users see
- `src/` - JavaScript code for the app
- `src/components/Recorder.js` - The main recording component
- `package.json` - Project setup

### ✅ **Backend Folder** (`backend/`)
Say: "This is the FastAPI server. Inside you'll find:"
- `main.py` - Server code that listens to frontend requests
- `requirements.txt` - Python packages needed
- `.env` - Secure storage for API keys

### ✅ **Root Folder** (project root)
Say: "This is the main project:"
- `README.md` - Instructions to run the app
- `TECHNICAL_EXPLANATION.md` - Detailed explanations

---

## 🚀 HOW TO RUN (FOR YOUR TEACHER TO UNDERSTAND)

### Step 1: Start Backend
```bash
cd backend
python -m venv .venv        # Create virtual environment
.\.venv\Scripts\Activate    # Activate it
pip install -r requirements.txt  # Install packages
python -m uvicorn main:app --host 127.0.0.1 --port 8000  # Run server
```

**What's Happening:**
- Creates isolated Python environment
- Installs all packages from requirements.txt
- Starts server on port 8000

### Step 2: Start Frontend
```bash
cd frontend
npm install      # Install JavaScript packages
npm start        # Run React app
```

**What's Happening:**
- Installs React and dependencies
- Starts development server on port 3000
- Opens browser automatically

### Step 3: Use App
- Open http://localhost:3000 in Chrome
- Click "Start Recording"
- Allow camera/microphone
- Speak for 5 seconds
- Watch transcription appear

---

## 💡 KEY TAKEAWAYS

1. **Frontend Folder** = User Interface (what user sees)
2. **Backend Folder** = Server/API (what process data)
3. **They Communicate** = HTTP requests between port 3000 and 8000
4. **Technologies** = React (frontend), FastAPI (backend)
5. **Security** = API keys stored in .env (hidden)
6. **Free Services** = Web Speech API (browser), WebRTC (camera)
7. **Professional** = Can upgrade to OpenAI Whisper when billing enabled

---

## 📸 Visual Folder Structure

```
webrtc-whisper-web-app/              ← Main Project
│
├── frontend/                         ← React App (Port 3000)
│   ├── public/
│   │   └── index.html               ← Main HTML page
│   ├── src/
│   │   ├── index.js                 ← Entry point
│   │   ├── App.js                   ← Main component
│   │   ├── App.css                  ← Styling
│   │   └── components/
│   │       └── Recorder.js          ← Recording logic
│   ├── package.json                 ← Dependencies
│   └── .env.example                 ← Config template
│
├── backend/                          ← FastAPI Server (Port 8000)
│   ├── main.py                      ← Server code
│   ├── requirements.txt              ← Python packages
│   ├── .env                          ← API keys (secret)
│   ├── .env.example                 ← Config template
│   └── .venv/                        ← Python packages folder
│
├── README.md                         ← How to run
└── TECHNICAL_EXPLANATION.md          ← Detailed guide
```

---

This document explains every folder and file in your project. Your teacher will understand the complete structure!
