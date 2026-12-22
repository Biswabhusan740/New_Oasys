import React from "react";
import { useChatbot } from "../../hooks/useChatbot";
import ChatbotWindow from "./ChatbotWindow";
import { MessageSquare, Bot, X } from "lucide-react";

export default function Chatbot() {
  const {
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
    toggleChatbot,
    sendMessage,
    startRecording,
    stopRecording,
    replayAudio,
    clearHistory,
    toggleMute,
    reconnectWebSocket,
  } = useChatbot();

  return (
    <div className="fixed bottom-6 right-6 z-[99999] flex flex-col items-end pointer-events-none">
      {/* Floating Chatbot Modal Window */}
      {isOpen && (
        <div className="pointer-events-auto mb-4 w-[calc(100vw-2rem)] sm:w-[380px] h-[580px] max-h-[82vh] transition-all duration-300 transform ease-in-out animate-in fade-in slide-in-from-bottom-5">
          <ChatbotWindow
            status={status}
            reconnectInfo={reconnectInfo}
            appState={appState}
            messages={messages}
            isMuted={isMuted}
            recordingTime={recordingTime}
            errorMessage={errorMessage}
            inputText={inputText}
            setInputText={setInputText}
            onSendMessage={sendMessage}
            onStartRecording={startRecording}
            onStopRecording={stopRecording}
            onReplayAudio={replayAudio}
            onClearHistory={clearHistory}
            onToggleMute={toggleMute}
            onClose={toggleChatbot}
            onMinimize={toggleChatbot}
            onReconnect={reconnectWebSocket}
          />
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={toggleChatbot}
        aria-label={isOpen ? "Close OASYS Assistant" : "Open OASYS Assistant"}
        title="OASYS Assistant"
        className={`pointer-events-auto relative flex items-center justify-center w-14 h-14 rounded-full text-white shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 ${isOpen
            ? "bg-slate-800 hover:bg-slate-700"
            : "bg-blue-600 hover:bg-blue-700"
          }`}
      >
        <div className="flex items-center justify-center w-full h-full overflow-hidden rounded-full">
          {isOpen ? (
            <X size={24} />
          ) : (
            <img
              src="/Chat_bot_icon.png"
              alt="OASYS Assistant"
              className="w-full h-full object-cover rounded-full"
              onError={(e) => {
                e.target.src = "https://oasystspl.com/assets_site/images/icon/Chat%20bot_1.gif";
              }}
            />
          )}
        </div>

        {/* Active Status Dot on Trigger Button */}
        {!isOpen && status === "CONNECTED" && (
          <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-slate-900"></span>
          </span>
        )}
      </button>
    </div>
  );
}
