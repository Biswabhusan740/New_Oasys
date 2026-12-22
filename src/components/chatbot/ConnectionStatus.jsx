import React from "react";
import { AlertCircle, RefreshCw, ExternalLink } from "lucide-react";
import { CHATBOT_CONFIG } from "../../config/chatbot";

export default function ConnectionStatus({
  status,
  reconnectInfo,
  errorMessage,
  onReconnect,
}) {
  if (status === "CONNECTED" && !errorMessage) return null;

  // Extract HTTP/HTTPS origin for certificate authorization
  const wsUrl = CHATBOT_CONFIG.websocketUrl;
  const sslHttpUrl = wsUrl.replace(/^wss:\/\//i, "https://").replace(/\/chat$/i, "");

  return (
    <div className="px-3 py-2 bg-amber-500/15 border-b border-amber-500/30 text-amber-200 text-xs flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 overflow-hidden">
          <AlertCircle size={14} className="text-amber-400 flex-shrink-0" />
          <span className="font-medium truncate">
            {errorMessage ? (
              errorMessage
            ) : status === "RECONNECTING" ? (
              `Connection lost. Retrying in ${Math.round((reconnectInfo?.delay || 1000) / 1000)}s...`
            ) : status === "CONNECTING" ? (
              "Connecting to OASYS Assistant..."
            ) : (
              "SSL Certificate Trust Required."
            )}
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          <a
            href={sslHttpUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Accept SSL certificate in browser"
            className="flex items-center gap-1 px-2 py-0.5 bg-amber-500/30 hover:bg-amber-500/40 text-amber-200 rounded text-[11px] font-semibold transition-colors"
          >
            <span>Trust SSL</span>
            <ExternalLink size={10} />
          </a>

          {(status === "DISCONNECTED" || status === "RECONNECTING") && (
            <button
              onClick={onReconnect}
              className="flex items-center gap-1 px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded text-[11px] font-medium transition-colors"
            >
              <RefreshCw size={11} />
              <span>Retry</span>
            </button>
          )}
        </div>
      </div>

      <p className="text-[10px] text-amber-300/80 leading-tight">
        If connecting fails: Click <strong>Trust SSL</strong>, click <em>Advanced ➔ Proceed</em> in the new tab, then click <strong>Retry</strong>.
      </p>
    </div>
  );
}
