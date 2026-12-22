import React, { useEffect, useRef } from "react";
import ChatHeader from "./ChatHeader";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import VoiceRecorder from "./VoiceRecorder";
import ConnectionStatus from "./ConnectionStatus";
import QuickActions from "./QuickActions";
import { Loader2 } from "lucide-react";

export default function ChatbotWindow({
  status,
  reconnectInfo,
  appState,
  messages,
  isMuted,
  recordingTime,
  errorMessage,
  inputText,
  setInputText,
  onSendMessage,
  onStartRecording,
  onStopRecording,
  onReplayAudio,
  onClearHistory,
  onToggleMute,
  onClose,
  onMinimize,
  onReconnect,
}) {
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom on message change or streaming update
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, appState]);

  const isRecording = appState === "RECORDING";
  const isProcessingAudio = appState === "PROCESSING_AUDIO";
  const isThinking = appState === "THINKING";

  return (
    <div className="flex flex-col h-full w-full bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden font-sans">
      {/* Header */}
      <ChatHeader
        status={status}
        isMuted={isMuted}
        onToggleMute={onToggleMute}
        onClearHistory={onClearHistory}
        onMinimize={onMinimize}
        onClose={onClose}
      />

      {/* Connection Banner */}
      <ConnectionStatus
        status={status}
        reconnectInfo={reconnectInfo}
        errorMessage={errorMessage}
        onReconnect={onReconnect}
      />

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
        {messages.map((msg, idx) => (
          <React.Fragment key={msg.id || idx}>
            <ChatMessage message={msg} onReplayAudio={onReplayAudio} />

            {/* Quick Actions after initial welcome message */}
            {msg.isWelcome && idx === 0 && (
              <QuickActions
                onSelectAction={onSendMessage}
                disabled={status !== "CONNECTED"}
              />
            )}
          </React.Fragment>
        ))}

        {/* AI Typing / Thinking Indicator */}
        {isThinking && (
          <div className="flex items-center gap-2 text-xs text-slate-400 py-2 px-1">
            <div className="w-6 h-6 rounded-lg bg-slate-800 flex items-center justify-center text-blue-400">
              <Loader2 size={14} className="animate-spin" />
            </div>
            <span className="font-medium text-slate-300">OASYS Assistant is typing...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Voice Recording Banner */}
      <VoiceRecorder
        isRecording={isRecording}
        isProcessing={isProcessingAudio}
        recordingTime={recordingTime}
        onStop={onStopRecording}
      />

      {/* Input Form */}
      <ChatInput
        inputText={inputText}
        setInputText={setInputText}
        onSendMessage={onSendMessage}
        onStartRecording={onStartRecording}
        onStopRecording={onStopRecording}
        isRecording={isRecording}
        disabled={status !== "CONNECTED"}
        status={status}
      />
    </div>
  );
}
