import { VoiceRecorder, BrowserSpeechRecognizer, transcribeWithSarvamAI } from "./audio";
import { CHATBOT_CONFIG } from "../../config/chatbot";

class SpeechService {
  constructor() {
    this.recorder = new VoiceRecorder();
    this.browserRecognizer = new BrowserSpeechRecognizer();
    this.isRecording = false;
  }

  async startRecording(languageCode = "en-IN", onLiveTranscript, onError) {
    this.isRecording = true;

    // 1. Always start media recorder to capture audio blob for STT API
    try {
      await this.recorder.start();
    } catch (err) {
      console.warn("[SpeechService] VoiceRecorder start failed:", err);
    }

    // 2. Also start live browser speech recognizer if supported
    if (this.browserRecognizer.isSupported()) {
      try {
        this.browserRecognizer.start(
          (liveText) => {
            if (onLiveTranscript && liveText) {
              onLiveTranscript(liveText);
            }
          },
          (errText) => {
            console.warn("[SpeechService] Browser speech warning:", errText);
            if (onError) onError("Unable to recognize your voice. Please try again.");
          },
          (finalText) => {
            if (onLiveTranscript && finalText) {
              onLiveTranscript(finalText);
            }
          },
          languageCode
        );
      } catch (err) {
        console.warn("[SpeechService] Browser speech recognizer error:", err);
      }
    }
  }

  async stopRecording() {
    this.isRecording = false;
    if (this.browserRecognizer.isListening) {
      this.browserRecognizer.stop();
    }
    const audioBlob = await this.recorder.stop();
    return audioBlob;
  }

  async transcribeAudio(audioBlob, languageCode = "en-IN") {
    if (!audioBlob || audioBlob.size === 0) {
      throw new Error("Unable to recognize your voice. Please try again.");
    }

    // Sarvam AI Multilingual Speech-to-Text Integration
    if (CHATBOT_CONFIG.sarvamApiKey) {
      try {
        console.log(`[SpeechService] Transcribing audio via Sarvam AI STT in ${languageCode}...`);
        const result = await transcribeWithSarvamAI(audioBlob, CHATBOT_CONFIG.sarvamApiKey, {
          languageCode: languageCode || "en-IN",
        });
        if (result && result.transcript && result.transcript.trim()) {
          return result.transcript.trim();
        }
      } catch (err) {
        console.warn("[SpeechService] Sarvam AI STT failed:", err);
      }
    }

    // Return empty if no backend transcript returned
    return "";
  }
}

export const speechService = new SpeechService();
export default speechService;
