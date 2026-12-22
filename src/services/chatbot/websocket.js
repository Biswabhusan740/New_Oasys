/**
 * OASYS Chatbot WebSocket Service & Protocol Adapter
 */
import { CHATBOT_CONFIG } from "../../config/chatbot";

const LOG_PREFIX = "[Chatbot WS]";

export class ChatbotWebSocketAdapter {
  constructor(options = {}) {
    this.url = options.url || CHATBOT_CONFIG.websocketUrl;
    this.ws = null;
    this.reconnectTimer = null;
    this.reconnectAttempts = 0;
    this.isExplicitDisconnect = false;

    // Callbacks
    this.onStatusChange = options.onStatusChange || (() => { });
    this.onNormalizedMessage = options.onNormalizedMessage || (() => { });
    this.onError = options.onError || (() => { });
  }

  /**
   * Connect to WebSocket Server
   */
  connect() {
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) {
      return;
    }

    this.isExplicitDisconnect = false;
    this.onStatusChange("CONNECTING");
    console.log(`${LOG_PREFIX} Connecting to ${this.url}...`);

    try {
      this.ws = new WebSocket(this.url);
      this.ws.binaryType = "arraybuffer";

      this.ws.onopen = (event) => {
        console.log(`${LOG_PREFIX} Connected successfully`);
        this.reconnectAttempts = 0;
        this.onStatusChange("CONNECTED");
      };

      this.ws.onmessage = async (event) => {
        try {
          const normalized = await this.normalizeMessage(event);
          if (normalized) {
            this.onNormalizedMessage(normalized);
          }
        } catch (err) {
          console.error(`${LOG_PREFIX} Error normalizing message:`, err);
        }
      };

      this.ws.onerror = (error) => {
        console.error(`${LOG_PREFIX} WebSocket Error:`, error);
        this.onError("Connection error occurred.");
      };

      this.ws.onclose = (event) => {
        console.log(`${LOG_PREFIX} Connection closed (code: ${event.code})`);
        this.ws = null;
        this.onStatusChange("DISCONNECTED");

        if (!this.isExplicitDisconnect && CHATBOT_CONFIG.reconnect) {
          this.scheduleReconnect();
        }
      };
    } catch (err) {
      console.error(`${LOG_PREFIX} Exception during connect:`, err);
      this.onStatusChange("DISCONNECTED");
      this.scheduleReconnect();
    }
  }

  /**
   * Schedule exponential backoff reconnect
   */
  scheduleReconnect() {
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);

    const delay = Math.min(
      CHATBOT_CONFIG.initialReconnectDelay * Math.pow(CHATBOT_CONFIG.reconnectFactor, this.reconnectAttempts),
      CHATBOT_CONFIG.maxReconnectDelay
    );

    this.reconnectAttempts++;
    console.log(`${LOG_PREFIX} Reconnecting in ${delay / 1000}s (Attempt ${this.reconnectAttempts})...`);

    this.onStatusChange("RECONNECTING", { delay, attempt: this.reconnectAttempts });

    this.reconnectTimer = setTimeout(() => {
      this.connect();
    }, delay);
  }

  /**
   * Manually trigger reconnect
   */
  reconnect() {
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
    this.disconnect();
    this.reconnectAttempts = 0;
    this.connect();
  }

  /**
   * Disconnect WebSocket
   */
  disconnect() {
    this.isExplicitDisconnect = true;
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.onStatusChange("DISCONNECTED");
  }

  /**
   * Check if WebSocket is open
   */
  isConnected() {
    return this.ws !== null && this.ws.readyState === WebSocket.OPEN;
  }

  /**
   * Generic Send
   */
  send(data) {
    if (!this.isConnected()) {
      console.warn(`${LOG_PREFIX} Cannot send message, WebSocket is not open.`);
      return false;
    }
    try {
      this.ws.send(data);
      return true;
    } catch (err) {
      console.error(`${LOG_PREFIX} Failed to send data:`, err);
      return false;
    }
  }

  /**
   * Send Text Message to Backend
   */
  sendText(text) {
    console.log(`${LOG_PREFIX} Sending text query:`, text);
    // Backend accepts JSON object {"type": "text", "text": text} or plain string text
    return this.send(JSON.stringify({ type: "text", text: text }));
  }

  /**
   * Send Audio Binary Frame & Base64 JSON Payload to Backend
   */
  sendAudio(audioChunkBuffer, audioBlob) {
    if (!this.isConnected()) {
      console.warn(`${LOG_PREFIX} Cannot send audio, WebSocket is not open.`);
      return false;
    }
    try {
      console.log(`${LOG_PREFIX} Sending audio binary frame (${audioChunkBuffer.byteLength || audioChunkBuffer.size} bytes)`);
      this.send(audioChunkBuffer);

      // Send Base64 JSON payload if blob is provided for servers expecting JSON audio schema
      if (audioBlob) {
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = reader.result;
          if (typeof result === "string") {
            const base64Data = result.split(",")[1];
            if (base64Data) {
              console.log(`${LOG_PREFIX} Sending Base64 audio JSON payload (${base64Data.length} chars)`);
              this.send(JSON.stringify({
                type: "audio",
                audio: base64Data,
                mimeType: audioBlob.type || "audio/webm",
              }));
            }
          }
        };
        reader.readAsDataURL(audioBlob);
      }
      return true;
    } catch (err) {
      console.error(`${LOG_PREFIX} Failed to send audio data:`, err);
      return false;
    }
  }

  /**
   * Protocol Normalizer
   * Transforms raw WebSocket frames into unified internal format
   */
  async normalizeMessage(event) {
    const data = event.data;

    // Handle Binary Audio Blob or ArrayBuffer from server (TTS Audio Chunks)
    if (data instanceof ArrayBuffer || (typeof Blob !== "undefined" && data instanceof Blob)) {
      let arrayBuffer = data;
      if (typeof Blob !== "undefined" && data instanceof Blob) {
        arrayBuffer = await data.arrayBuffer();
      }
      return {
        type: "audio",
        audioData: arrayBuffer,
        timestamp: Date.now(),
      };
    }

    // Handle Text / JSON
    if (typeof data === "string") {
      try {
        const parsed = JSON.parse(data);

        // Normalize supported backend JSON message schema:
        // 1. Debug messages
        if (parsed.type === "debug") {
          return { type: "debug", message: parsed.message };
        }

        // 2. User speech-to-text transcript echo
        if (parsed.type === "user_query") {
          return { type: "user_query", text: parsed.text };
        }

        // 2b. Sarvam STT partial & final transcripts to stream into input box
        const normType = (parsed.type || "").replace(".", "_");
        if (normType === "transcript_final" || normType === "transcript_partial" || normType === "stt_result") {
          return {
            type: normType,
            transcript: parsed.transcript || parsed.text || parsed.content || "",
          };
        }

        // 3. Response stream start
        if (parsed.type === "start") {
          return { type: "start" };
        }

        // 4. Streaming text chunk
        if (parsed.type === "chunk") {
          return { type: "chunk", content: parsed.content || "" };
        }

        // 5. Sources metadata & language detection
        if (parsed.type === "sources") {
          return {
            type: "sources",
            sources: parsed.sources || [],
            language: parsed.language || "en",
          };
        }

        // 6. Response stream end
        if (parsed.type === "end") {
          return { type: "end" };
        }

        // Generic JSON fallback
        return {
          type: parsed.type || "text",
          text: parsed.text || parsed.message || parsed.content || "",
          raw: parsed,
        };
      } catch (e) {
        // Plain non-JSON text string
        return {
          type: "chunk",
          content: data,
        };
      }
    }

    return null;
  }
}
