import { useState, useEffect, useRef, useCallback } from "react";
import { CHATBOT_CONFIG } from "../config/chatbot";
import { ChatbotWebSocketAdapter } from "../services/chatbot/websocket";
import { VoiceRecorder, AudioResponsePlayer, BrowserSpeechRecognizer, PcmAudioStreamer } from "../services/chatbot/audio";

/**
 * Helper to check if a user message was already added in the current active turn.
 * In a standard chatbot interface, every turn has AT MOST ONE user message before
 * an assistant response is produced.
 */
function hasUserMessageInCurrentTurn(prevMessages) {
  if (!prevMessages || prevMessages.length === 0) return false;

  for (let i = prevMessages.length - 1; i >= 0; i--) {
    const msg = prevMessages[i];
    if (msg.role === "user") {
      return true; // Found a user message in the current turn!
    }
    if (msg.role === "assistant" && !msg.isStreaming && msg.text) {
      // Reached a finished assistant response from a prior turn, stop searching
      return false;
    }
  }
  return false;
}

/**
 * Helper to strip markdown formatting for text-to-speech reading
 */
function stripMarkdown(text) {
  if (!text) return "";
  return text
    .replace(/#+\s+/g, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/`(.*?)`/g, "$1")
    .replace(/\[(.*?)\]\(.*?\)/g, "$1")
    .replace(/[\*\-\+]\s+/g, "")
    .replace(/^\d+\.\s+/gm, "")
    .trim();
}

/**
 * Helper to play SpeechSynthesis text audio for the current response text
 */
function speakResponseText(text, onEnded) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    if (onEnded) onEnded();
    return;
  }

  window.speechSynthesis.cancel();
  const cleanText = stripMarkdown(text);
  if (!cleanText) {
    if (onEnded) onEnded();
    return;
  }

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.rate = 1.0;
  utterance.pitch = 1.0;

  utterance.onend = () => {
    if (onEnded) onEnded();
  };

  utterance.onerror = (e) => {
    console.error("[SpeechSynthesis] Error:", e);
    if (onEnded) onEnded();
  };

  window.speechSynthesis.speak(utterance);
}

export function useChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState("DISCONNECTED"); // CONNECTING, CONNECTED, DISCONNECTED, RECONNECTING
  const [reconnectInfo, setReconnectInfo] = useState({ delay: 0, attempt: 0 });
  const [appState, setAppState] = useState("IDLE"); // IDLE, CONNECTING, CONNECTED, RECORDING, PROCESSING_AUDIO, THINKING, STREAMING, PLAYING_AUDIO, ERROR

  const [messages, setMessages] = useState(() => {
    try {
      const saved = sessionStorage.getItem(CHATBOT_CONFIG.storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // Filter out consecutive duplicate user messages from legacy history
          const cleaned = [];
          for (let i = 0; i < parsed.length; i++) {
            const msg = parsed[i];
            if (msg.role === "user") {
              const lastMsg = cleaned[cleaned.length - 1];
              if (lastMsg && lastMsg.role === "user") {
                continue; // Skip consecutive user message
              }
            }
            cleaned.push(msg);
          }
          return cleaned;
        }
      }
    } catch (e) { }
    return [];
  });

  const [isMuted, setIsMuted] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [errorMessage, setErrorMessage] = useState(null);
  const [inputText, setInputText] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("or-IN");

  const toggleVoiceLanguage = useCallback(() => {
    setSelectedLanguage((prev) => {
      if (prev === "or-IN") return "hi-IN";
      if (prev === "hi-IN") return "en-IN";
      return "or-IN";
    });
  }, []);

  // Refs for persistent instances
  const wsAdapterRef = useRef(null);
  const recorderRef = useRef(null);
  const playerRef = useRef(null);
  const speechRecognizerRef = useRef(null);
  const pcmStreamerRef = useRef(null);
  const activeMessageIdRef = useRef(null);
  const recordingTimerRef = useRef(null);
  const currentAudioChunksRef = useRef([]);
  const latestVoiceTranscriptRef = useRef("");
  const isActivelyRecordingRef = useRef(false);
  const isWaitingForFinalTranscriptRef = useRef(false);
  const nativeTranscriptCapturedRef = useRef(false);

  // Save messages to sessionStorage
  useEffect(() => {
    try {
      sessionStorage.setItem(CHATBOT_CONFIG.storageKey, JSON.stringify(messages));
    } catch (e) { }
  }, [messages]);

  // Initialize VoiceRecorder, AudioPlayer, BrowserSpeechRecognizer, and PcmAudioStreamer once
  useEffect(() => {
    recorderRef.current = new VoiceRecorder();
    playerRef.current = new AudioResponsePlayer();
    speechRecognizerRef.current = new BrowserSpeechRecognizer();
    pcmStreamerRef.current = new PcmAudioStreamer();

    return () => {
      if (speechRecognizerRef.current) speechRecognizerRef.current.stop();
      if (pcmStreamerRef.current) pcmStreamerRef.current.stop();
      if (recorderRef.current) recorderRef.current.stopTracks();
      if (playerRef.current) playerRef.current.clear();
      if (wsAdapterRef.current) wsAdapterRef.current.disconnect();
    };
  }, []);

  // Set initial welcome message if messages list is empty
  useEffect(() => {
    if (messages.length === 0) {
      const welcomeMsg = {
        id: "welcome_msg",
        role: "assistant",
        text: CHATBOT_CONFIG.welcomeMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        isWelcome: true,
      };
      setMessages([welcomeMsg]);
    }
  }, [messages.length]);

  // Handle incoming normalized WebSocket messages
  const handleNormalizedMessage = useCallback((msg) => {
    console.log("[useChatbot] Received normalized WS msg:", msg.type);

    switch (msg.type) {
      case "debug":
        console.log("[useChatbot Debug]:", msg.message);
        break;

      case "transcript_partial":
        // Accept partial streaming hypotheses only while active audio streaming is ongoing
        if (!isActivelyRecordingRef.current) {
          console.log("[useChatbot] Ignored partial STT transcript after recording stopped:", msg.transcript);
          break;
        }

        if (msg.transcript) {
          console.log("[useChatbot] Sarvam partial native STT transcript:", msg.transcript);
          latestVoiceTranscriptRef.current = msg.transcript;
          setInputText(msg.transcript);
        }
        break;

      case "transcript_final":
        // Accept final STT transcript if actively recording OR waiting for backend result after speech_end
        if (!isActivelyRecordingRef.current && !isWaitingForFinalTranscriptRef.current) {
          console.log("[useChatbot] Ignored late final STT transcript:", msg.transcript);
          break;
        }

        if (msg.transcript) {
          console.log("[useChatbot] Sarvam final native STT transcript accepted:", msg.transcript);
          latestVoiceTranscriptRef.current = msg.transcript;
          setInputText(msg.transcript);
          isWaitingForFinalTranscriptRef.current = false;
        }
        break;

      case "user_query":
        if (msg.text) {
          latestVoiceTranscriptRef.current = msg.text;
        }
        // Only transition to THINKING if not actively recording voice
        setAppState((currentAppState) => {
          if (currentAppState === "RECORDING") {
            return "RECORDING"; // Stay in RECORDING state until user clicks Stop!
          }
          return "THINKING";
        });
        setMessages((prev) => {
          if (hasUserMessageInCurrentTurn(prev)) {
            return prev;
          }
          return [
            ...prev,
            {
              id: `user_${Date.now()}`,
              role: "user",
              text: msg.text,
              timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            },
          ];
        });
        break;

      case "start":
        setAppState("STREAMING");
        currentAudioChunksRef.current = [];
        if (playerRef.current) {
          playerRef.current.clear();
        }
        if (typeof window !== "undefined" && "speechSynthesis" in window) {
          window.speechSynthesis.cancel();
        }
        const newAssistantId = `assistant_${Date.now()}`;
        activeMessageIdRef.current = newAssistantId;

        setMessages((prev) => [
          ...prev,
          {
            id: newAssistantId,
            role: "assistant",
            text: "",
            sources: [],
            audioChunks: [],
            isStreaming: true,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ]);
        break;

      case "chunk":
        if (activeMessageIdRef.current) {
          setAppState("STREAMING");
          setMessages((prev) =>
            prev.map((m) =>
              m.id === activeMessageIdRef.current
                ? { ...m, text: m.text + msg.content, isStreaming: true }
                : m
            )
          );
        }
        break;

      case "audio":
        if (msg.audioData) {
          currentAudioChunksRef.current.push(msg.audioData);
          if (playerRef.current) {
            playerRef.current.addChunk(msg.audioData);
          }
        }
        break;

      case "sources":
        if (activeMessageIdRef.current) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === activeMessageIdRef.current
                ? { ...m, sources: msg.sources || [], language: msg.language }
                : m
            )
          );
        }
        break;

      case "end":
        if (activeMessageIdRef.current) {
          const finishedId = activeMessageIdRef.current;
          const chunks = [...currentAudioChunksRef.current];

          setMessages((prev) =>
            prev.map((m) =>
              m.id === finishedId
                ? { ...m, isStreaming: false, audioChunks: chunks }
                : m
            )
          );
          activeMessageIdRef.current = null;
        }

        // Read/Play audio for current response ONLY if not muted
        if (!isMuted) {
          const currentChunks = [...currentAudioChunksRef.current];
          if (playerRef.current && currentChunks.length > 0) {
            playerRef.current.clear();
            currentChunks.forEach((chunk) => playerRef.current.addChunk(chunk));
            setAppState("PLAYING_AUDIO");
            playerRef.current.playCollectedAudio(() => {
              setAppState("IDLE");
            });
          } else {
            setMessages((prev) => {
              const lastMsg = prev[prev.length - 1];
              if (lastMsg && lastMsg.role === "assistant" && lastMsg.text) {
                setAppState("PLAYING_AUDIO");
                speakResponseText(lastMsg.text, () => {
                  setAppState("IDLE");
                });
              } else {
                setAppState("IDLE");
              }
              return prev;
            });
          }
        } else {
          setAppState("IDLE");
        }
        break;

      default:
        break;
    }
  }, [isMuted]);

  // Connect WebSocket
  const connectWebSocket = useCallback(() => {
    if (!wsAdapterRef.current) {
      wsAdapterRef.current = new ChatbotWebSocketAdapter({
        onStatusChange: (newStatus, info) => {
          setStatus(newStatus);
          if (newStatus === "RECONNECTING" && info) {
            setReconnectInfo(info);
          }
        },
        onNormalizedMessage: handleNormalizedMessage,
        onError: (errText) => {
          setErrorMessage(errText);
        },
      });
    }

    if (!wsAdapterRef.current.isConnected()) {
      wsAdapterRef.current.connect();
    }
  }, [handleNormalizedMessage]);

  // Voice Recording Toggle (Strictly On-Click Only)
  const stopRecording = useCallback(async () => {
    isActivelyRecordingRef.current = false;

    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }

    if (pcmStreamerRef.current) {
      pcmStreamerRef.current.stop();
    }

    if (speechRecognizerRef.current && speechRecognizerRef.current.isListening) {
      speechRecognizerRef.current.stop();
    }

    if (recorderRef.current) {
      recorderRef.current.stopTracks();
    }

    if (wsAdapterRef.current && wsAdapterRef.current.isConnected()) {
      try {
        wsAdapterRef.current.send(JSON.stringify({ type: "speech_end" }));
      } catch (e) { }
    }

    setAppState("IDLE");
  }, []);

  const startRecording = useCallback(async () => {
    if (!wsAdapterRef.current || !wsAdapterRef.current.isConnected()) {
      setErrorMessage("Connection to OASYS AI is required for voice conversations.");
      return;
    }

    // Stop any active audio stream first
    await stopRecording();

    setErrorMessage(null);
    setRecordingTime(0);
    setInputText(""); // Fresh clear: reset text input box for new recording session
    latestVoiceTranscriptRef.current = "";
    isActivelyRecordingRef.current = true;
    isWaitingForFinalTranscriptRef.current = true;
    nativeTranscriptCapturedRef.current = false;
    setAppState("RECORDING");

    recordingTimerRef.current = setInterval(() => {
      setRecordingTime((prev) => prev + 1);
    }, 1000);

    // Start 16kHz PCM Audio Streamer over WebSocket directly to Sarvam STT
    if (pcmStreamerRef.current) {
      await pcmStreamerRef.current.start(wsAdapterRef.current);
    }
  }, [stopRecording]);

  // Send Text Message
  const sendMessage = useCallback((text) => {
    if (!text || !text.trim()) return;

    if (!wsAdapterRef.current || !wsAdapterRef.current.isConnected()) {
      setErrorMessage("Unable to connect to OASYS AI. Retrying...");
      if (wsAdapterRef.current) wsAdapterRef.current.connect();
      return;
    }

    const trimmedText = text.trim();
    setErrorMessage(null);
    setInputText(""); // Clear text input state upon sending message

    // Cancel ongoing speech/audio playback when user submits a new query
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (playerRef.current) {
      playerRef.current.clear();
    }
    currentAudioChunksRef.current = [];

    // Add user message to UI (checking to prevent duplicate addition)
    setMessages((prev) => {
      if (hasUserMessageInCurrentTurn(prev)) {
        return prev;
      }
      return [
        ...prev,
        {
          id: `user_${Date.now()}`,
          role: "user",
          text: trimmedText,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ];
    });

    setAppState("THINKING");

    // Send through WebSocket
    wsAdapterRef.current.sendText(trimmedText);
  }, []);

  // Open / Close chatbot window
  const toggleChatbot = useCallback(() => {
    setIsOpen((prev) => {
      const nextState = !prev;
      if (nextState) {
        connectWebSocket();
      } else {
        stopRecording();
      }
      return nextState;
    });
  }, [connectWebSocket, stopRecording]);

  // Replay / Read audio for current message
  const replayAudio = useCallback((msg) => {
    if (!msg) return;

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (playerRef.current) {
      playerRef.current.clear();
    }

    if (msg.audioChunks && msg.audioChunks.length > 0 && playerRef.current) {
      msg.audioChunks.forEach((chunk) => playerRef.current.addChunk(chunk));
      setAppState("PLAYING_AUDIO");
      playerRef.current.playCollectedAudio(() => {
        setAppState("IDLE");
      });
    } else if (msg.text) {
      setAppState("PLAYING_AUDIO");
      speakResponseText(msg.text, () => {
        setAppState("IDLE");
      });
    }
  }, []);

  // Clear conversation history
  const clearHistory = useCallback(() => {
    if (playerRef.current) playerRef.current.clear();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setMessages([]);
    try {
      sessionStorage.removeItem(CHATBOT_CONFIG.storageKey);
    } catch (e) { }
  }, []);

  // Mute toggle
  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const nextMute = !prev;
      if (playerRef.current) {
        playerRef.current.setMuted(nextMute);
        if (nextMute) playerRef.current.stop();
      }
      if (nextMute && typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      return nextMute;
    });
  }, []);

  return {
    isOpen,
    status,
    reconnectInfo,
    appState,
    messages,
    isMuted,
    recordingTime,
    errorMessage,
    inputText,
    setInputText,
    selectedLanguage,
    setSelectedLanguage,
    toggleVoiceLanguage,
    toggleChatbot,
    sendMessage,
    startRecording,
    stopRecording,
    replayAudio,
    clearHistory,
    toggleMute,
    reconnectWebSocket: () => wsAdapterRef.current && wsAdapterRef.current.reconnect(),
  };
}
