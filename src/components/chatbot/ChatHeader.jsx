import React from "react";
import { Volume2, VolumeX, RotateCcw, Minus, X } from "lucide-react";

export default function ChatHeader({
  status,
  isMuted,
  onToggleMute,
  onClearHistory,
  onMinimize,
  onClose,
}) {
  // Status Indicator Dot and Label
  const getStatusBadge = () => {
    switch (status) {
      case "CONNECTED":
        return (
          <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Connected
          </span>
        );
      case "CONNECTING":
      case "RECONNECTING":
        return (
          <span className="flex items-center gap-1.5 text-xs font-medium text-amber-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            {status === "RECONNECTING" ? "Reconnecting..." : "Connecting..."}
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1.5 text-xs font-medium text-rose-400">
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
            </span>
            Disconnected
          </span>
        );
    }
  };

  return (
    <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800 text-white rounded-t-2xl shadow-sm select-none">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-slate-800 border border-slate-700/80 overflow-hidden shadow-md flex-shrink-0">
          <img
            src="/Chat_bot_icon.png"
            alt="OASYS Assistant"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = "https://oasystspl.com/assets_site/images/icon/Chat%20bot_1.gif";
            }}
          />
        </div>
        <div className="min-w-0">
          <h3 className="text-xs font-semibold tracking-wide text-white whitespace-nowrap truncate">
            OASYS Assistant
          </h3>
          <div className="mt-0.5">{getStatusBadge()}</div>
        </div>
      </div>

      <div className="flex items-center gap-1">
        {/* Mute Toggle */}
        <button
          onClick={onToggleMute}
          aria-label={isMuted ? "Unmute response audio" : "Mute response audio"}
          title={isMuted ? "Unmute response audio" : "Mute response audio"}
          className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>

        {/* Clear Conversation */}
        <button
          onClick={onClearHistory}
          aria-label="Clear conversation history"
          title="Clear conversation history"
          className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
        >
          <RotateCcw size={16} />
        </button>

        {/* Minimize */}
        <button
          onClick={onMinimize}
          aria-label="Minimize chatbot"
          title="Minimize"
          className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
        >
          <Minus size={16} />
        </button>

        {/* Close */}
        <button
          onClick={onClose}
          aria-label="Close chatbot"
          title="Close"
          className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
