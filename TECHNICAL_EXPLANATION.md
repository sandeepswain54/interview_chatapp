# WebRTC Whisper Transcription Web App - Technical Explanation

## 📋 PROJECT OVERVIEW
A web application where you speak into your camera/microphone, and your speech is **instantly converted into text** on the screen in real-time.

---

## 🎬 FRONTEND (React Application)

### What We Used:
- **React** - JavaScript library for building the user interface
- **Hooks** (useState, useRef, useMemo) - React features for managing state and references
- **Web Speech API** - Built-in browser technology for speech recognition
- **WebRTC (getUserMedia)** - Browser API to access camera and microphone
- **CSS** - Styling for beautiful UI

### How Frontend Works:

#### 1️⃣ **Webcam Display**
```
When you click "Start Recording":
→ Browser asks permission to access camera
→ Your face appears in the video feed (mirrored like a mirror)
→ Real webcam stream is captured using WebRTC
```

**Code Part:**
```javascript
const stream = await navigator.mediaDevices.getUserMedia({ 
  video: true,  // Captures camera feed
  audio: true   // Captures microphone audio
});
videoRef.current.srcObject = stream;  // Display video on screen
```

#### 2️⃣ **Real-Time Transcription**
```
While you're speaking:
→ Browser Speech API listens to your microphone
→ Converts speech to text automatically
→ Text appears word-by-word as you speak
→ No delay = REAL-TIME
```

**Code Part:**
```javascript
const recognition = new window.webkitSpeechRecognition();
recognition.continuous = true;        // Keeps listening
recognition.interimResults = true;    // Shows interim text
recognition.onresult = (event) => {
  // Gets your speech and updates text in real-time
  setTranscription(fullTranscript);
};
recognition.start();                  // Starts listening
```

#### 3️⃣ **Auto-Stop After 5 Seconds**
```
setTimeout(() => {
  recognition.stop();  // Stops listening
  stopCamera();        // Turns off camera
}, 5000);             // After 5000 milliseconds
```

### Frontend Features:
- ✅ Beautiful gradient background (teal/green colors)
- ✅ Responsive design (works on phone/tablet/desktop)
- ✅ Error handling (shows if camera permission denied)
- ✅ Status indicator (shows "🎤 Listening" while recording)
- ✅ Large textarea for transcription display

---

## ⚙️ BACKEND (FastAPI - Python Server)

### What We Used:
- **FastAPI** - Modern Python web framework for APIs
- **Python** - Programming language
- **OpenAI Whisper API** - Professional speech-to-text service (optional, for premium accuracy)
- **python-dotenv** - For secure environment variables (API keys)
- **CORS** - Allows frontend to talk to backend

### How Backend Works:

#### 1️⃣ **Server Setup**
```python
from fastapi import FastAPI
app = FastAPI()

# Allows React app on localhost:3000 to send requests
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:3000"])
```

**What This Does:**
- Creates a web server that listens on port 8000
- Allows communication between frontend (3000) and backend (8000)
- Protects with CORS (only allows trusted sources)

#### 2️⃣ **Health Check Endpoint**
```python
@app.get("/")
def health_check():
    return {"status": "ok", "message": "API is running"}
```

**What This Does:**
- When you visit http://127.0.0.1:8000/
- Returns confirmation that server is working
- Shows current transcription model being used

#### 3️⃣ **Transcription Endpoint** (Optional - for Whisper API)
```python
@app.post("/transcribe")
async def transcribe_audio(file: UploadFile):
    # Receives audio file from frontend
    # Sends to OpenAI Whisper API
    # Returns transcribed text back to frontend
```

**Process:**
1. Frontend sends audio file (wav or webm)
2. Backend saves it temporarily
3. Sends to OpenAI Whisper API with key from environment
4. Whisper analyzes audio and returns text
5. Backend sends text back to frontend
6. Deletes temporary file (cleanup)

#### 4️⃣ **Environment Variables (Secure API Key Storage)**
```
File: backend/.env
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxx
OPENAI_TRANSCRIPTION_MODEL=whisper-1
```

**Why This Is Important:**
- API keys are NEVER hardcoded in code
- Keys are private and secure
- Can change keys without editing code
- Different keys for dev/production

---

## 🔗 HOW FRONTEND & BACKEND CONNECT

### Communication Flow:

```
┌─────────────────┐
│   CHROME APP    │
│  (localhost:3000)
│                 │
│ ┌─────────────┐ │
│ │  Webcam    │ │  ← User speaks here
│ │  Feed      │ │
│ └─────────────┘ │
│                 │
│ ┌─────────────┐ │
│ │ Real-Time   │ │  ← Text appears here (Web Speech API)
│ │ Transcription││
│ └─────────────┘ │
└─────────────────┘
```

### Current Setup (Working Now):
- **Frontend only** uses Browser Web Speech API
- **No backend needed** for transcription (free!)
- Frontend handles everything locally
- Backend sits idle (ready for future use)

### Optional: With Whisper API (When Billing Enabled):

```
STEP 1: User Speaks
┌──────────────────┐
│ Your voice (mic) │
└──────────────────┘
         ↓
STEP 2: Frontend Captures
┌──────────────────────────┐
│ React App                │
│ - Records audio (5 sec)  │
│ - Converts to audio file │
└──────────────────────────┘
         ↓
STEP 3: Sends to Backend (HTTP POST)
┌────────────────────────────────────┐
│ Frontend → Backend Communication   │
│ POST /transcribe                   │
│ Content: audio file (wav/webm)     │
│ Network: HTTP over internet        │
└────────────────────────────────────┘
         ↓
STEP 4: Backend Processes
┌──────────────────────────────────┐
│ FastAPI Backend (Port 8000)      │
│ - Receives audio file            │
│ - Loads OpenAI API key from .env │
│ - Sends to Whisper API           │
└──────────────────────────────────┘
         ↓
STEP 5: OpenAI Whisper Processes
┌──────────────────────────────────┐
│ OpenAI Servers (Cloud)           │
│ - Analyzes audio                 │
│ - Returns transcribed text       │
└──────────────────────────────────┘
         ↓
STEP 6: Backend Returns to Frontend
┌──────────────────────────────────────┐
│ Backend → Frontend Communication    │
│ Response: {"text": "your words"}    │
│ Network: HTTP response (JSON)       │
└──────────────────────────────────────┘
         ↓
STEP 7: Display on Screen
┌──────────────────────────┐
│ React Updates Textarea   │
│ Shows transcribed text   │
└──────────────────────────┘
```

---

## 🛠️ TECHNOLOGIES & WHY WE CHOSE THEM

### Frontend: React
- **Why:** Easy to build interactive UI
- **Why:** Real-time updates when data changes
- **Why:** Component-based (reusable code blocks)
- **What It Does:** Manages user interface and interactions

### Browser APIs (Web Speech, WebRTC, getUserMedia)
- **Why:** Built-in to browsers (no extra installation)
- **Why:** Free (no API costs)
- **Why:** Instant speech recognition without uploading
- **What They Do:** Capture camera/mic and convert speech to text locally

### Backend: FastAPI
- **Why:** Fast and modern Python framework
- **Why:** Easy to build APIs quickly
- **Why:** Built-in documentation
- **What It Does:** Receives data from frontend, processes it, sends results back

### OpenAI Whisper API (Optional, For Professional Use)
- **Why:** Most accurate speech-to-text available
- **Why:** World-class AI model
- **Why:** Supports 99+ languages
- **What It Does:** Professional-grade speech transcription

### Environment Variables & .env File
- **Why:** Keeps API keys secret and safe
- **Why:** Can change settings without editing code
- **Why:** Different settings for development vs production
- **What It Does:** Stores sensitive info securely

---

## 📊 How Each Part Works Together

### Frontend (React):
- Handles **user interface** (button, camera, text display)
- Uses **Web Speech API** for transcription
- Uses **WebRTC** for camera access
- Sends/receives data to/from backend

### Backend (FastAPI):
- Listens for requests from frontend
- Validates incoming data
- Sends to Whisper API (if configured)
- Returns results to frontend
- Handles errors gracefully

### Network (HTTP):
- **HTTP/1.1 Protocol** - Standard web communication
- **JSON Format** - Data is sent as structured text
- **Multipart/Form-Data** - Used for sending audio files
- **Port 3000** - Frontend listens here
- **Port 8000** - Backend listens here

---

## 🔄 Complete User Journey

1. **User Opens App**
   - Loads React app in Chrome
   - Sees "Start Recording" button

2. **User Clicks Button**
   - Browser asks for camera/mic permission
   - User clicks "Allow"

3. **Camera Turns On**
   - Live video feed shows user's face
   - Mirrored (like a mirror)

4. **Speech Recognition Starts**
   - Browser Web Speech API begins listening
   - Mode shows: "🎤 Listening (Real-Time)"

5. **User Speaks**
   - Words appear in textarea as user speaks
   - No delay = REAL-TIME transcription

6. **5 Seconds Pass**
   - Recording stops automatically
   - Camera turns off
   - Final transcription stays on screen

7. **Can Record Again**
   - Button becomes clickable
   - User can start another recording

---

## 💡 Key Technical Concepts Explained

### Synchronous vs Asynchronous
- **Synchronous:** Wait for response (blocking)
- **Asynchronous:** Continue while waiting (async/await)
- **Used:** Backend uses async for faster responses

### React Hooks
- **useState:** Stores changing data (transcription, isRecording)
- **useRef:** Keeps references to DOM elements (video, microphone)
- **useMemo:** Optimizes performance (canRecord button state)

### CORS (Cross-Origin Resource Sharing)
- **Problem:** Frontend (3000) can't talk to backend (8000) by default
- **Solution:** Backend explicitly allows frontend with CORS headers
- **Why:** Security - prevents unauthorized requests

### API Endpoints (Routes)
- **GET /** - Health check
- **POST /transcribe** - Sends audio, gets text back
- **HTTP Methods:** GET (retrieve), POST (send data)

### Environment Variables
- **What:** Settings stored outside code
- **Why:** API keys stay secret
- **How:** Create .env file, Python loads with python-dotenv

---

## 📈 Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    USER'S COMPUTER                       │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │         CHROME BROWSER (localhost:3000)          │  │
│  │                                                   │  │
│  │  ┌────────────────────────────────────────────┐  │  │
│  │  │           React Component                   │  │  │
│  │  │  - Button (Start Recording)                │  │  │
│  │  │  - Video Element (Webcam)                 │  │  │
│  │  │  - Textarea (Transcription Display)       │  │  │
│  │  └────────────────────────────────────────────┘  │  │
│  │                        ↓                          │  │
│  │  ┌────────────────────────────────────────────┐  │  │
│  │  │        Browser APIs (Free, Built-in)       │  │  │
│  │  │  - WebRTC (Camera Access)                 │  │  │
│  │  │  - Web Speech API (Real-Time Transcription)  │  │
│  │  │  - getUserMedia (Microphone Access)        │  │  │
│  │  └────────────────────────────────────────────┘  │  │
│  │                                                   │  │
│  │  [Optional] Can also send to backend:            │  │
│  │  ─────────────────────────────────────────→      │  │
│  │                                                   │  │
│  └──────────────────────────────────────────────────┘  │
│                        ↓  ↑                             │
│               HTTP Request/Response                     │
│                (JSON over internet)                     │
│                        ↓  ↑                             │
│  ┌──────────────────────────────────────────────────┐  │
│  │   FastAPI Backend (localhost:8000 / port 8000)   │  │
│  │                                                   │  │
│  │  ┌────────────────────────────────────────────┐  │  │
│  │  │       FastAPI Server (Python)              │  │  │
│  │  │  - Receives audio from frontend            │  │  │
│  │  │  - Loads API key from .env file            │  │  │
│  │  │  - Sends to OpenAI Whisper (optional)      │  │  │
│  │  │  - Returns transcribed text                │  │  │
│  │  └────────────────────────────────────────────┘  │  │
│  │                        ↓                          │  │
│  │  ┌────────────────────────────────────────────┐  │  │
│  │  │    [Optional] OpenAI Whisper API (Cloud)    │  │  │
│  │  │    (Requires billing, professional model)  │  │  │
│  │  └────────────────────────────────────────────┘  │  │
│  │                                                   │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

## 🎓 Summary for Your Teacher

**What This Project Does:**
- ✅ Captures live video feed of user
- ✅ Captures audio from microphone
- ✅ Converts speech to text in real-time
- ✅ Displays transcribed text on screen
- ✅ Fully functional, working application

**Technologies Used:**
- **Frontend:** React + Browser APIs (Web Speech, WebRTC)
- **Backend:** FastAPI + Python
- **APIs:** Optional OpenAI Whisper for professional accuracy
- **Security:** Environment variables for API keys

**Why This Architecture:**
- Frontend handles **user experience** (UI, real-time transcription)
- Backend handles **data processing** (receives audio, sends to APIs)
- Browser APIs handle **device access** (camera, microphone)
- Separation of concerns (frontend ≠ backend)

**Scalability:**
- Can add authentication (login system)
- Can add database (store transcriptions)
- Can add language support (multiple languages)
- Can add video storage (save recordings)

---

## 🔧 Running the Project

### Start Backend:
```bash
cd backend
.\.venv\Scripts\Activate.ps1
python -m uvicorn main:app --host 127.0.0.1 --port 8000
```

### Start Frontend:
```bash
cd frontend
npm start
```

### Access:
- Frontend: http://localhost:3000
- Backend: http://127.0.0.1:8000

---

This explanation covers everything your teacher would want to know about the architecture, technologies, and how everything works together!
