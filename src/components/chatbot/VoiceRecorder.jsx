import React from "react";
import { Mic, Square, Loader2 } from "lucide-react";

export default function VoiceRecorder({
  isRecording,
  isProcessing,
  recordingTime,
  onStop,
}) {
  if (!isRecording && !isProcessing) return null;

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950/90 border-t border-slate-800 text-xs text-white">
      {isRecording ? (
        <>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
            </span>
            <span className="font-semibold text-rose-400">Recording...</span>
            <span className="font-mono text-slate-300 ml-1">{formatTimer(recordingTime)}</span>
          </div>

          <button
            onClick={onStop}
            className="flex items-center gap-1 px-2.5 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded-lg transition-colors font-medium text-[11px]"
          >
            <Square size={12} />
            <span>Stop</span>
          </button>
        </>
      ) : (
        <div className="flex items-center gap-2 text-cyan-400 py-0.5">
          <Loader2 size={14} className="animate-spin" />
          <span className="font-medium">Processing your voice...</span>
        </div>
      )}
    </div>
  );
}
