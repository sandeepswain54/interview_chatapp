# WebRTC Whisper Transcription web App

This project records microphone audio in the browser and sends it to a FastAPI backend, which calls OpenAI Whisper (`whisper-1`) to return transcribed text.

## Project Structure

```text
webrtc-whisper-web-app/
  frontend/   # React app
  backend/    # FastAPI app
```

## 1) Backend Setup (FastAPI)

```bash
cd backend
python -m venv .venv
# Windows PowerShell
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Create `.env` in `backend/` and add:

```env
OPENAI_API_KEY=your_real_openai_api_key
OPENAI_TRANSCRIPTION_MODEL=gpt-4o-mini-transcribe
```

Run backend:

```bash
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

## 2) Frontend Setup (React)

```bash
cd frontend
npm install
```

(Optional) Create `.env` in `frontend/` if backend URL is different:

```env
REACT_APP_BACKEND_URL=http://127.0.0.1:8000
```

Run frontend:

```bash
npm start
```

The app opens at `http://localhost:3000`.

## How It Works

1. Click **Start Recording**.
2. Browser asks for mic permission.
3. Audio is recorded for 5 seconds with `MediaRecorder`.
4. Frontend uploads audio to `POST /transcribe`.
5. Backend sends file to Whisper API and returns `{ "text": "..." }`.
6. Transcribed text is shown in the textarea.

## Notes

- Do not hardcode API keys. Use environment variables.
- If your browser does not support `audio/wav` in `MediaRecorder`, the frontend falls back to `audio/webm`.
- If you see a 403 model access error, your project key cannot use that model. Change `OPENAI_TRANSCRIPTION_MODEL` in `backend/.env` to a model your project can access.
