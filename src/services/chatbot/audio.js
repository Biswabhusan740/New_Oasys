/**
 * OASYS Chatbot Audio Service (Recorder & Player)
 */

export class VoiceRecorder {
  constructor() {
    this.mediaRecorder = null;
    this.audioStream = null;
    this.isRecording = false;
    this.chunks = [];
    this.onChunkCallback = null;
  }

  /**
   * Start recording microphone input
   */
  async start(onChunkCallback) {
    if (this.isRecording) return;
    this.chunks = [];
    this.onChunkCallback = onChunkCallback;

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Browser does not support audio recording.");
      }

      this.audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });

      // Determine mimeType supported by browser
      let mimeType = "audio/webm;codecs=opus";
      if (typeof MediaRecorder !== "undefined") {
        if (!MediaRecorder.isTypeSupported(mimeType)) {
          if (MediaRecorder.isTypeSupported("audio/webm")) {
            mimeType = "audio/webm";
          } else if (MediaRecorder.isTypeSupported("audio/mp4")) {
            mimeType = "audio/mp4";
          } else if (MediaRecorder.isTypeSupported("audio/ogg")) {
            mimeType = "audio/ogg";
          } else {
            mimeType = ""; // Browser default
          }
        }
      }

      const options = mimeType ? { mimeType } : {};
      this.mediaRecorder = new MediaRecorder(this.audioStream, options);

      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          this.chunks.push(event.data);
          if (this.onChunkCallback) {
            this.onChunkCallback(event.data);
          }
        }
      };

      this.mediaRecorder.start(250); // Collect data every 250ms
      this.isRecording = true;
      console.log("[Chatbot Audio] Microphone recording started.");
    } catch (err) {
      this.stopTracks();
      this.isRecording = false;
      console.error("[Chatbot Audio] VoiceRecorder start error:", err);
      if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
        throw new Error("Microphone permission is required for voice conversations.");
      }
      throw err;
    }
  }

  /**
   * Stop recording and return complete Blob
   */
  stop() {
    return new Promise((resolve) => {
      if (!this.mediaRecorder || !this.isRecording) {
        this.stopTracks();
        resolve(null);
        return;
      }

      this.mediaRecorder.onstop = () => {
        const mimeType = this.mediaRecorder.mimeType || "audio/webm";
        const completeBlob = new Blob(this.chunks, { type: mimeType });
        this.stopTracks();
        this.isRecording = false;
        console.log(`[Chatbot Audio] Recording stopped (${completeBlob.size} bytes).`);
        resolve(completeBlob);
      };

      try {
        if (this.mediaRecorder.state !== "inactive") {
          if (typeof this.mediaRecorder.requestData === "function") {
            this.mediaRecorder.requestData();
          }
          this.mediaRecorder.stop();
        } else {
          this.mediaRecorder.onstop();
        }
      } catch (e) {
        this.stopTracks();
        this.isRecording = false;
        resolve(null);
      }
    });
  }

  stopTracks() {
    if (this.audioStream) {
      this.audioStream.getTracks().forEach((track) => track.stop());
      this.audioStream = null;
    }
    this.mediaRecorder = null;
  }
}

/**
 * Real-time 16kHz 16-bit PCM Audio Streamer for Sarvam STT WebSocket
 */
export class PcmAudioStreamer {
  constructor() {
    this.audioContext = null;
    this.scriptProcessor = null;
    this.mediaStreamSource = null;
    this.micStream = null;
    this.isStreaming = false;
  }

  async start(wsAdapter) {
    this.stop();
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        return;
      }
      this.micStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          channelCount: 1,
          sampleRate: 16000
        }
      });

      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      this.audioContext = new AudioContextClass({ sampleRate: 16000 });
      if (this.audioContext.state === "suspended") {
        await this.audioContext.resume();
      }

      this.mediaStreamSource = this.audioContext.createMediaStreamSource(this.micStream);
      this.scriptProcessor = this.audioContext.createScriptProcessor(4096, 1, 1);

      const NOISE_GATE_THRESHOLD = 0.002;

      this.scriptProcessor.onaudioprocess = (event) => {
        const samples = event.inputBuffer.getChannelData(0);
        let sum = 0;
        for (let i = 0; i < samples.length; i++) {
          sum += samples[i] * samples[i];
        }
        const rms = Math.sqrt(sum / samples.length);
        if (rms < NOISE_GATE_THRESHOLD) return;

        const buffer = new ArrayBuffer(samples.length * 2);
        const view = new DataView(buffer);
        let offset = 0;
        for (let i = 0; i < samples.length; i++, offset += 2) {
          let s = Math.max(-1, Math.min(1, samples[i]));
          view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
        }

        if (wsAdapter && wsAdapter.isConnected()) {
          wsAdapter.send(buffer);
        }
      };

      this.mediaStreamSource.connect(this.scriptProcessor);
      this.scriptProcessor.connect(this.audioContext.destination);
      this.isStreaming = true;
      console.log("[PcmAudioStreamer] 16kHz PCM audio streaming started.");
    } catch (err) {
      console.error("[PcmAudioStreamer] Failed to start PCM streaming:", err);
      this.stop();
    }
  }

  stop() {
    if (this.scriptProcessor) {
      this.scriptProcessor.onaudioprocess = null;
      try { this.scriptProcessor.disconnect(); } catch (e) {}
      this.scriptProcessor = null;
    }
    if (this.mediaStreamSource) {
      try { this.mediaStreamSource.disconnect(); } catch (e) {}
      this.mediaStreamSource = null;
    }
    if (this.audioContext) {
      try { this.audioContext.close(); } catch (e) {}
      this.audioContext = null;
    }
    if (this.micStream) {
      this.micStream.getTracks().forEach((track) => track.stop());
      this.micStream = null;
    }
    this.isStreaming = false;
    console.log("[PcmAudioStreamer] 16kHz PCM audio streaming stopped.");
  }
}

/**
 * Browser-native Speech Recognition (Speech-to-Text)
 */
export class BrowserSpeechRecognizer {
  constructor() {
    const SpeechRecognition =
      typeof window !== "undefined" &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);
    this.recognition = SpeechRecognition ? new SpeechRecognition() : null;
    this.isListening = false;
    this.transcript = "";
  }

  isSupported() {
    return !!this.recognition;
  }

  start(onTranscriptCallback, onErrorCallback, onEndCallback, lang) {
    if (!this.recognition) {
      if (onErrorCallback) onErrorCallback("Speech recognition is not supported in this browser.");
      return;
    }

    // Auto-detect browser/user Indian language preference (Odia, Hindi, Tamil, Bengali, Telugu, Marathi, Gujarati, etc.)
    const userLocales =
      typeof navigator !== "undefined"
        ? (navigator.languages && navigator.languages.length ? Array.from(navigator.languages) : [navigator.language])
        : [];

    const indianLocaleMap = {
      or: "or-IN", // Odia
      hi: "hi-IN", // Hindi
      ta: "ta-IN", // Tamil
      bn: "bn-IN", // Bengali
      te: "te-IN", // Telugu
      mr: "mr-IN", // Marathi
      gu: "gu-IN", // Gujarati
      kn: "kn-IN", // Kannada
      ml: "ml-IN", // Malayalam
      pa: "pa-IN", // Punjabi
    };

    let targetLang = lang;
    if (!targetLang || targetLang === "en-US") {
      targetLang = "or-IN";
    }

    this.transcript = "";
    this.recognition.continuous = true;
    this.recognition.interimResults = true;
    this.recognition.lang = targetLang;

    this.recognition.onresult = (event) => {
      let currentTranscript = "";
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        currentTranscript += event.results[i][0].transcript;
      }
      if (currentTranscript) {
        this.transcript = currentTranscript;
        if (onTranscriptCallback) {
          onTranscriptCallback(currentTranscript);
        }
      }
    };

    this.recognition.onerror = (event) => {
      console.error("[BrowserSpeechRecognizer] Error:", event.error);
      if (onErrorCallback && event.error !== "no-speech") {
        onErrorCallback(event.error || "Voice recognition error.");
      }
    };

    this.recognition.onend = () => {
      this.isListening = false;
      if (onEndCallback) onEndCallback(this.transcript);
    };

    try {
      this.recognition.start();
      this.isListening = true;
      console.log("[BrowserSpeechRecognizer] Listening for voice input...");
    } catch (e) {
      console.error("[BrowserSpeechRecognizer] Start error:", e);
      if (onErrorCallback) onErrorCallback("Failed to start voice recognition.");
    }
  }

  stop() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) { }
      this.isListening = false;
    }
  }
}

export class AudioResponsePlayer {
  constructor() {
    this.audioContext = null;
    this.audioChunks = [];
    this.currentSource = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.audioElement = null;
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (this.audioElement) {
      this.audioElement.muted = muted;
    }
  }

  addChunk(arrayBuffer) {
    if (arrayBuffer && arrayBuffer.byteLength > 0) {
      this.audioChunks.push(arrayBuffer);
    }
  }

  clear() {
    this.stop();
    this.audioChunks = [];
  }

  stop() {
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement.currentTime = 0;
      this.audioElement = null;
    }
    if (this.currentSource) {
      try {
        this.currentSource.stop();
      } catch (e) { }
      this.currentSource = null;
    }
    this.isPlaying = false;
  }

  async playCollectedAudio(onEndedCallback) {
    if (this.isMuted) {
      console.log("[Chatbot Audio] Audio player is muted, skipping playback.");
      if (onEndedCallback) onEndedCallback();
      return;
    }

    if (this.audioChunks.length === 0) {
      if (onEndedCallback) onEndedCallback();
      return;
    }

    this.stop();

    try {
      // Create unified blob from binary audio chunks
      const combinedBlob = new Blob(this.audioChunks, { type: "audio/wav" });
      const url = URL.createObjectURL(combinedBlob);

      this.audioElement = new Audio(url);
      this.audioElement.muted = this.isMuted;
      this.isPlaying = true;

      this.audioElement.onended = () => {
        this.isPlaying = false;
        URL.revokeObjectURL(url);
        if (onEndedCallback) onEndedCallback();
      };

      this.audioElement.onerror = (e) => {
        console.error("[Chatbot Audio] Audio element playback error:", e);
        this.isPlaying = false;
        URL.revokeObjectURL(url);
        if (onEndedCallback) onEndedCallback();
      };

      await this.audioElement.play();
      console.log("[Chatbot Audio] TTS Audio response playback started.");
    } catch (err) {
      console.error("[Chatbot Audio] Failed to play audio:", err);
      this.isPlaying = false;
      if (onEndedCallback) onEndedCallback();
    }
  }
}
