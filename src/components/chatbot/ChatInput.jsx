import React, { useEffect, useRef } from "react";
import { Send, Mic, MicOff } from "lucide-react";

export default function ChatInput({
  onSendMessage,
  onStartRecording,
  onStopRecording,
  isRecording,
  disabled,
  status,
  inputText = "",
  setInputText = () => {},
}) {
  const textareaRef = useRef(null);

  // Auto-expand height when text updates (via typing or voice input)
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 100)}px`;
    }
  }, [inputText]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    if (!inputText || !inputText.trim() || disabled || status !== "CONNECTED") return;
    onSendMessage(inputText);
    setInputText("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleTextareaChange = (e) => {
    setInputText(e.target.value);
  };

  const isConnected = status === "CONNECTED";

  return (
    <div className="p-3 bg-slate-900 border-t border-slate-800 rounded-b-2xl">
      <div className="flex items-end gap-2 bg-slate-800/80 border border-slate-700/80 rounded-xl p-1.5 focus-within:border-blue-500 transition-colors">
        {/* Microphone Button */}
        <button
          onClick={isRecording ? onStopRecording : onStartRecording}
          disabled={!isConnected}
          aria-label={isRecording ? "Stop voice recording" : "Start voice recording"}
          title={
            !isConnected
              ? "Disconnected from AI server"
              : isRecording
                ? "Stop recording"
                : "Voice input"
          }
          className={`p-2 rounded-lg transition-all flex-shrink-0 ${isRecording
              ? "bg-rose-600 text-white animate-pulse"
              : isConnected
                ? "text-slate-300 hover:text-white hover:bg-slate-700"
                : "text-slate-600 cursor-not-allowed"
            }`}
        >
          {isRecording ? <MicOff size={18} /> : <Mic size={18} />}
        </button>

        {/* Text Input Area */}
        <textarea
          ref={textareaRef}
          value={inputText}
          onChange={handleTextareaChange}
          onKeyDown={handleKeyDown}
          disabled={!isConnected || isRecording}
          placeholder={
            !isConnected
              ? "Connecting to server..."
              : isRecording
                ? "Listening to voice..."
                : "Type your message..."
          }
          rows={1}
          className="flex-grow bg-transparent text-xs md:text-sm text-white placeholder-slate-400 focus:outline-none resize-none max-h-24 py-1.5 px-1 leading-relaxed"
        />

        {/* Send Button */}
        <button
          onClick={handleSubmit}
          disabled={!inputText.trim() || !isConnected || disabled || isRecording}
          aria-label="Send message"
          title="Send message"
          className={`p-2 rounded-lg transition-all flex-shrink-0 ${inputText.trim() && isConnected && !disabled && !isRecording
              ? "bg-blue-600 hover:bg-blue-500 text-white shadow-sm"
              : "bg-slate-800 text-slate-600 cursor-not-allowed"
            }`}
        >
          <Send size={18} />
        </button>
      </div>

      <div className="flex justify-between items-center px-1 mt-1.5 text-[10px] text-slate-500">
        <span>Press Enter to send</span>
        {/* <span>OASYS AI v1.0</span> */}
      </div>
    </div>
  );
}
