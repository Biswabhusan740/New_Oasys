import React from "react";
import { Volume2, Bot, FileText, User } from "lucide-react";

/**
 * Simple sanitized Markdown parser for AI responses
 */
function renderMarkdown(text) {
  if (!text) return null;

  // Split into paragraphs / lines
  const lines = text.split("\n");

  return lines.map((line, lineIdx) => {
    let trimmed = line.trim();
    if (!trimmed) return <div key={lineIdx} className="h-2" />;

    // Bullet points
    if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
      const content = trimmed.substring(2);
      return (
        <li key={lineIdx} className="ml-4 list-disc text-slate-200 my-0.5">
          {formatInline(content)}
        </li>
      );
    }

    // Numbered list
    const numMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
    if (numMatch) {
      return (
        <li key={lineIdx} className="ml-4 list-decimal text-slate-200 my-0.5">
          {formatInline(numMatch[2])}
        </li>
      );
    }

    // Headings
    if (trimmed.startsWith("### ")) {
      return (
        <h4 key={lineIdx} className="font-semibold text-white mt-2 mb-1 text-sm">
          {formatInline(trimmed.substring(4))}
        </h4>
      );
    }
    if (trimmed.startsWith("## ") || trimmed.startsWith("# ")) {
      return (
        <h3 key={lineIdx} className="font-bold text-white mt-2 mb-1 text-base">
          {formatInline(trimmed.replace(/^#+\s+/, ""))}
        </h3>
      );
    }

    return (
      <p key={lineIdx} className="my-1 leading-relaxed text-slate-200">
        {formatInline(line)}
      </p>
    );
  });
}

/**
 * Bold & Code formatting inline
 */
function formatInline(str) {
  // Replace **bold**
  const parts = str.split(/(\*\*.*?\*\*|\*.*?\*|`.*?`)/g);

  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="font-semibold text-white">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={i} className="italic text-slate-300">{part.slice(1, -1)}</em>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={i} className="px-1.5 py-0.5 bg-slate-900 text-blue-300 font-mono text-xs rounded">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export default function ChatMessage({ message, onReplayAudio }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex w-full mb-3.5 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div className={`flex gap-2.5 max-w-[85%] ${isUser ? "flex-row-reverse" : "flex-row"}`}>
        {/* Avatar */}
        <div
          className={`flex-shrink-0 w-7 h-7 rounded-full overflow-hidden flex items-center justify-center text-xs font-semibold ${
            isUser
              ? "bg-blue-600 text-white"
              : "bg-slate-800 border border-slate-700/80 shadow-sm"
          }`}
        >
          {isUser ? (
            <User size={14} />
          ) : (
            <img
              src="/Chat_bot_icon.png"
              alt="OASYS Assistant"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = "https://oasystspl.com/assets_site/images/icon/Chat%20bot_1.gif";
              }}
            />
          )}
        </div>

        {/* Message Bubble */}
        <div className="flex flex-col">
          <div
            className={`px-3.5 py-2.5 rounded-2xl text-xs md:text-sm shadow-sm ${
              isUser
                ? "bg-blue-600 text-white rounded-tr-sm"
                : "bg-slate-800/90 border border-slate-700/70 text-slate-100 rounded-tl-sm"
            }`}
          >
            {/* Header label for assistant */}
            {!isUser && (
              <div className="flex items-center justify-between gap-2 mb-1.5 pb-1 border-b border-slate-700/50">
                <span className="text-[11px] font-semibold text-slate-300">
                  OASYS Assistant
                </span>

                {/* Speaker Replay Audio Button */}
                {message.text && (
                  <button
                    onClick={() => onReplayAudio(message)}
                    aria-label="Play response text audio"
                    title="Play response text audio"
                    className="flex items-center gap-1 text-[10px] text-slate-400 hover:text-white px-2 py-0.5 bg-slate-700/60 hover:bg-slate-700 rounded transition-colors"
                  >
                    <Volume2 size={12} />
                    <span>Play</span>
                  </button>
                )}
              </div>
            )}

            {/* Message Body */}
            <div className="break-words">
              {isUser ? (
                <p className="leading-relaxed whitespace-pre-wrap">{message.text}</p>
              ) : (
                renderMarkdown(message.text)
              )}

              {/* Streaming Indicator */}
              {message.isStreaming && (
                <span className="inline-block ml-1 w-1.5 h-3.5 bg-blue-400 animate-pulse align-middle" />
              )}
            </div>

          </div>

          {/* Timestamp */}
          <span
            className={`text-[10px] text-slate-500 mt-1 ${
              isUser ? "text-right mr-1" : "text-left ml-1"
            }`}
          >
            {message.timestamp}
          </span>
        </div>
      </div>
    </div>
  );
}
