import Recorder from "./components/Recorder";

function App() {
  return (
    <main className="page">
      <section className="card">
        <h1>WebRTC Whisper Transcription</h1>
        <p className="subtitle">
          Click the button, speak for 5 seconds, and see near real-time text.
        </p>
        <Recorder />
      </section>
    </main>
  );
}

export default App;
