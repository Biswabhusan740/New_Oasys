/**
 * OASYS Chatbot Configuration
 */

const getDefaultWsUrl = () => {
  return "wss://13.202.125.200:8035/chat";
};

export const CHATBOT_CONFIG = {
  // Default WebSocket URL (uses same-origin proxy when in browser, or explicit env var)
  websocketUrl:
    import.meta.env.VITE_CHATBOT_WS_URL || getDefaultWsUrl(),

  // Reconnection options
  reconnect: true,
  initialReconnectDelay: 1000,
  maxReconnectDelay: 30000,
  reconnectFactor: 2,

  // Languages supported for UI & Backend Multilingual Voice Recognition
  supportedLanguages: [
    { code: "en-US", name: "English", native: "English" },
    { code: "or-IN", name: "Odia", native: "ଓଡ଼ିଆ" },
    { code: "hi-IN", name: "Hindi", native: "हिन्दी" },
    { code: "bn-IN", name: "Bengali", native: "বাংলা" },
    { code: "ta-IN", name: "Tamil", native: "தமிழ்" },
    { code: "te-IN", name: "Telugu", native: "తెలుగు" },
    { code: "mr-IN", name: "Marathi", native: "मराठी" },
    { code: "gu-IN", name: "Gujarati", native: "ગુજરાતી" },
  ],

  // Storage key for session persistence
  storageKey: "oasys_chatbot_history_v1",

  // Quick Action Suggestions
  quickActions: [
    "Our Services",
    "Digital Transformation",
    "Engineering Solutions",
    "Contact OASYS",
  ],

  // Default welcome message
  welcomeMessage: `Hello! 👋

I'm the OASYS Assistant.

I can help you with information about OASYS Engineering, digital transformation, engineering solutions, services, and general enquiries.

You can type your question or use your voice.`,
};
