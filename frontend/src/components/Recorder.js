import { useMemo, useRef, useState } from "react";

function Recorder() {
  const recognitionRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [transcription, setTranscription] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState("");

  const canRecord = useMemo(() => !isRecording, [isRecording]);

  const startRealTimeTranscription = () => {
    const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;

    if (!SpeechRecognition) {
      setError(
        "Web Speech API not available in your browser. Please use Chrome, Edge, or Safari."
      );
      return false;
    }

    const recognition = new SpeechRecognition();
    recognition.language = "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;

    let finalTranscript = "";

    recognition.onstart = () => {
      setMode("🎤 Listening (Real-Time)");
    };

    recognition.onresult = (event) => {
      let interimTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          finalTranscript += transcript + " ";
        } else {
          interimTranscript += transcript;
        }
      }

      // Show both final and interim results for real-time feedback
      setTranscription((finalTranscript + interimTranscript).trim());
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setError(`Mic error: ${event.error}. Retrying...`);
      // Try again automatically
      setTimeout(() => {
        if (recognitionRef.current) {
          recognition.start();
        }
      }, 500);
    };

    recognition.onend = () => {
      setMode("Browser Speech Recognition (Real-Time)");
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
      return true;
    } catch (err) {
      console.error("Error starting recognition:", err);
      setError("Could not start speech recognition.");
      return false;
    }
  };

  const stopRealTimeTranscription = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const startRecording = async () => {
    setError("");
    setTranscription("");

    // Request both video and audio from webcam
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: true, 
        audio: true 
      });
      
      streamRef.current = stream;

      // Display video feed
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      // Start real-time transcription
      const recognitionStarted = startRealTimeTranscription();
      if (!recognitionStarted) {
        stopCamera();
        return;
      }

      setIsRecording(true);

      // Stop recording and transcription after 5 seconds
      setTimeout(() => {
        stopRealTimeTranscription();
        stopCamera();
        setIsRecording(false);
      }, 5000);
    } catch (err) {
      const permissionDenied =
        err?.name === "NotAllowedError" ||
        err?.name === "PermissionDeniedError";

      setError(
        permissionDenied
          ? "Camera/Microphone access denied. Please allow permissions and try again."
          : err?.message || "Could not access camera or microphone."
      );
      setIsRecording(false);
      stopCamera();
    }
  };

  return (
    <div className="recorder">
      <button className="record-btn" onClick={startRecording} disabled={!canRecord}>
        {isRecording ? "Recording..." : "Start Recording"}
      </button>

      <div className="video-container">
        <video
          ref={videoRef}
          className="video-feed"
          autoPlay
          playsInline
          muted
        />
      </div>

      {mode && <p className="mode-label">Mode: {mode}</p>}
      {error && <p className="error">{error}</p>}

      <label htmlFor="transcription" className="label">
        Transcription
      </label>
      <textarea
        id="transcription"
        className="transcription-box"
        value={transcription}
        readOnly
        placeholder="Your transcription will appear here..."
      />
    </div>
  );
}

export default Recorder;
