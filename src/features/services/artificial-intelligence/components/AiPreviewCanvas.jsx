import { CheckCircle2, Mic, ShieldCheck, ScanFace, FileText, BarChart3, Workflow, Eye, Terminal, Check } from "lucide-react";

function PreviewCanvas({ item, accent }) {
  const isBlue = accent === "blue";
  const accentColor = isBlue ? "#1657ff" : "#0284c7";
  const badgeBg = isBlue ? "bg-blue-50 text-[#1657ff] border-blue-200" : "bg-sky-50 text-[#0284c7] border-sky-200";
  return <div className="relative overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white p-6 shadow-sm">
    {
      /* Daylight Header Strip */
    }
    <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-4">
      <div className="flex items-center gap-2.5">
        <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-50" />
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F172A]">
          {item.category}
        </span>
      </div>
      <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold ${badgeBg}`}>
        {item.metric}
      </span>
    </div>

    {
      /* Simulated Telemetry / Wireframe Stage */
    }
    <div className="mt-5 space-y-4">
      {
        /* Input Trigger */
      }
      <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
        <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-[#64748B]">
          <Terminal className="h-3.5 w-3.5" style={{ color: accentColor }} />
          <span>SIMULATED OPERATIONAL INTAKE</span>
        </div>
        <p className="mt-1.5 text-xs font-semibold text-[#1E293B]">
          &ldquo;{item.prompt}&rdquo;
        </p>
      </div>

      {
        /* Visual Analytics Graphic */
      }
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
        <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2 text-[11px] font-mono font-bold text-[#64748B]">
          <span>ENGINE STREAM TELEMETRY</span>
          <span className="text-emerald-600">STATE: VERIFIED // ACTIVE</span>
        </div>

        <div className="mt-3">
          {item.visualType === "chat-voice" && <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Mic className="h-4 w-4 text-[#1657ff]" />
              <div className="flex flex-1 items-center gap-1">
                {[40, 75, 30, 90, 60, 100, 45, 80, 60, 30, 85, 45, 95, 55, 35, 70].map((h, i) => <span
                  key={i}
                  className="w-1 rounded-full bg-[#1657ff]/40"
                  style={{ height: `${h * 0.22}px` }}
                />)}
              </div>
              <span className="font-mono text-[10px] text-[#64748B]">0.18s</span>
            </div>
            <div className="text-[11px] text-[#64748B]">
              Audio Packet: 16kHz PCM &bull; Noise Floor: -48dB &bull; Transcribed 100%
            </div>
          </div>}

          {item.visualType === "doc-search" && <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
              <FileText className="h-4 w-4" style={{ color: accentColor }} />
              <span>Hybrid Semantic Vector Search (Cosine Similarity: 0.94)</span>
            </div>
            <div className="flex gap-2">
              <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-700">
                Chunk #184
              </span>
              <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-700">
                Confidence: 99.2%
              </span>
              <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-700">
                Source Verified
              </span>
            </div>
          </div>}

          {item.visualType === "vision" && <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 font-medium text-[#0F172A]">
                <Eye className="h-4 w-4 text-emerald-600" />
                <span>Real-time YOLO Bounding Boxes (30 FPS)</span>
              </div>
              <span className="font-mono text-[11px] text-slate-500">Node #SDC-04</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
              <div className="rounded bg-slate-50 p-1.5 border border-slate-200">
                <span className="text-[#64748B] block text-[9px]">RESOLUTION</span>
                <span className="font-bold text-[#0F172A]">1920x1080</span>
              </div>
              <div className="rounded bg-slate-50 p-1.5 border border-slate-200">
                <span className="text-[#64748B] block text-[9px]">LATENCY</span>
                <span className="font-bold text-emerald-600">18ms</span>
              </div>
              <div className="rounded bg-slate-50 p-1.5 border border-slate-200">
                <span className="text-[#64748B] block text-[9px]">DETECTIONS</span>
                <span className="font-bold text-[#1657ff]">14 Objects</span>
              </div>
            </div>
          </div>}

          {item.visualType === "identity" && <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 font-medium text-[#0F172A]">
                <ScanFace className="h-4 w-4 text-[#1657ff]" />
                <span>3D Anti-Spoof Liveness Authentication</span>
              </div>
              <span className="font-mono text-[11px] text-emerald-600 font-bold">MATCH: 99.8%</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[#64748B]">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              <span>Biometric hash encrypted &bull; 0ms cloud egress &bull; SDC local node</span>
            </div>
          </div>}

          {item.visualType === "dashboard" && <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 font-medium text-[#0F172A]">
                <BarChart3 className="h-4 w-4 text-[#0284c7]" />
                <span>Live Database Connector (SAP HANA / Postgres)</span>
              </div>
              <span className="font-mono text-[11px] text-[#0284c7] font-bold">LIVE SYNC</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full bg-[#0284c7] rounded-full" style={{ width: "74%" }} />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-[#64748B]">
              <span>Query Exec: 42ms</span>
              <span>Payload: 1,480 Records</span>
            </div>
          </div>}

          {item.visualType === "workflow" && <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 font-medium text-[#0F172A]">
                <Workflow className="h-4 w-4 text-[#1657ff]" />
                <span>Autonomous SLA Trigger & Escalation</span>
              </div>
              <span className="font-mono text-[11px] text-emerald-600 font-bold">ROUTED</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[#64748B]">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              <span>Notification delivered to nodal officer &bull; Auto-ticket logged</span>
            </div>
          </div>}
        </div>
      </div>

      {
        /* Structured Output */
      }
      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
        <div className="flex items-center justify-between text-[11px] font-mono font-bold text-slate-500">
          <span>VERIFIED OASYS INTELLIGENCE OUTPUT</span>
          <span className="text-blue-600 font-semibold">ROLE-AUTH OK</span>
        </div>
        <p className="mt-2 text-xs font-medium leading-relaxed text-[#0F172A]">
          {item.response}
        </p>
        <div className="mt-3 flex items-center gap-2 border-t border-slate-200/60 pt-2 text-[10px] font-mono text-[#64748B]">
          <Check className="h-3 w-3 text-emerald-600" />
          <span>{item.sourceTag}</span>
        </div>
      </div>
    </div>
  </div>;
}
