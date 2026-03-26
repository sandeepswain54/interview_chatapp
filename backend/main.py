import os
import tempfile
from pathlib import Path

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from openai import OpenAI
from dotenv import load_dotenv

# Load local .env file for development.
load_dotenv()

TRANSCRIPTION_MODEL = os.getenv("OPENAI_TRANSCRIPTION_MODEL", "gpt-4o-mini-transcribe")

app = FastAPI(title="WebRTC Whisper Transcription API")

# Allow frontend dev server to call this API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_openai_client() -> OpenAI:
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        raise HTTPException(
            status_code=500,
            detail="OPENAI_API_KEY is not set in environment variables.",
        )
    return OpenAI(api_key=api_key)


@app.get("/")
def health_check() -> dict:
    return {
        "status": "ok",
        "message": "Transcription API is running.",
        "model": TRANSCRIPTION_MODEL,
    }


@app.post("/transcribe")
async def transcribe_audio(file: UploadFile = File(...)) -> dict:
    if not file.filename:
        raise HTTPException(status_code=400, detail="No filename provided.")

    suffix = Path(file.filename).suffix or ".webm"
    temp_file_path = None

    try:
        # Save upload to a temporary file because Whisper API expects a file object.
        with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as temp_file:
            temp_file_path = temp_file.name
            content = await file.read()
            temp_file.write(content)

        client = get_openai_client()

        with open(temp_file_path, "rb") as audio_file:
            result = client.audio.transcriptions.create(
                model=TRANSCRIPTION_MODEL,
                file=audio_file,
            )

        return {"text": result.text}

    except HTTPException:
        raise
    except Exception as exc:
        error_message = str(exc)

        if "model_not_found" in error_message or "does not have access to model" in error_message:
            raise HTTPException(
                status_code=403,
                detail=(
                    f"Transcription failed: your API key does not have access to model '{TRANSCRIPTION_MODEL}'. "
                    "Set OPENAI_TRANSCRIPTION_MODEL in backend/.env to a model available for your project "
                    "(for example: gpt-4o-mini-transcribe), and ensure billing is active."
                ),
            )

        raise HTTPException(status_code=500, detail=f"Transcription failed: {error_message}")
    finally:
        await file.close()
        if temp_file_path and os.path.exists(temp_file_path):
            os.remove(temp_file_path)
