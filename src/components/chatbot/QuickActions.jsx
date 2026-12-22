import React from "react";
import { CHATBOT_CONFIG } from "../../config/chatbot";
import { ChevronRight } from "lucide-react";

export default function QuickActions({ onSelectAction, disabled }) {
  const actions = CHATBOT_CONFIG.quickActions;

  return (
    <div className="my-3 px-1">
      <p className="text-[11px] font-medium text-slate-400 mb-2">
        Suggested Queries:
      </p>
      <div className="flex flex-wrap gap-1.5">
        {actions.map((action, idx) => (
          <button
            key={idx}
            onClick={() => onSelectAction(action)}
            disabled={disabled}
            className={`flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg border transition-all ${
              disabled
                ? "border-slate-800 text-slate-600 cursor-not-allowed"
                : "border-slate-700/80 bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white hover:border-blue-500/60 shadow-sm"
            }`}
          >
            <span>{action}</span>
            <ChevronRight size={12} className="opacity-70" />
          </button>
        ))}
      </div>
    </div>
  );
}
