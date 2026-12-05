import React from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  FileCheck2,
  Mic,
  Radio,
  Trash2,
  User,
  Users,
  Zap,
} from "lucide-react";

export default function TranscriptPanel({
  username,
  isProductOwner,
  isListening,
  transcriptLog,
  liveTranscript,
  manualInput,
  setManualInput,
  finishing,
  copiedTranscript,
  clientConfirmed,
  transcriptBottomRef,
  onCopyTranscript,
  onRemoveEntry,
  onManualSubmit,
  onFinish,
  onClientConfirm,
}) {
  return (
    <div className="w-[430px] flex flex-col h-full bg-[#080d19] border-l border-cyan-500/20 shadow-2xl shrink-0">
      {/* Stream Header */}
      <div className="p-4 border-b border-cyan-500/20 bg-[#0c1322]">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-cyan-500/10 border border-cyan-500/30">
              <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white tracking-wide flex items-center gap-2">
                Live Meeting Transcript
                {isListening && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                )}
              </h2>
              <p className="text-[11px] text-slate-400">
                Continuous dialogue recording for AI extraction
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onCopyTranscript}
              className="p-1.5 rounded bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-cyan-300 border border-slate-700 transition cursor-pointer text-xs flex items-center gap-1"
              title="Copy full transcript"
            >
              {copiedTranscript ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span className="text-[10px]">Copy</span>
            </button>
            <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-mono text-xs">
              {transcriptLog.length} Turns
            </span>
          </div>
        </div>
      </div>

      {/* Transcript Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
        {transcriptLog.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500 space-y-3">
            <div className="w-14 h-14 rounded-full bg-slate-800/60 border border-slate-700/60 flex items-center justify-center relative">
              <Mic className="w-6 h-6 text-cyan-400 animate-pulse" />
              <span className="w-full h-full rounded-full border border-cyan-500/30 animate-ping absolute" />
            </div>
            <p className="text-xs font-semibold text-slate-300">
              Listening to Conversation...
            </p>
            <p className="text-[11px] text-slate-400 max-w-[280px] leading-relaxed">
              Speak or type notes below.
            </p>
          </div>
        ) : (
          transcriptLog.map((entry) => {
            const isPO =
              entry.role?.toLowerCase().includes("owner") ||
              entry.role?.toLowerCase().includes("po") ||
              entry.role === "ba" ||
              entry.speaker?.toLowerCase().includes("product owner");
            return (
              <div
                key={entry.id}
                className="group relative bg-[#0d1527]/90 border border-slate-700/70 hover:border-cyan-400/40 rounded-xl p-3 shadow-md transition-all duration-150 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded tracking-wide uppercase flex items-center gap-1 ${
                        isPO
                          ? "bg-purple-500/20 text-purple-300 border border-purple-500/40"
                          : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      }`}
                    >
                      {isPO ? (
                        <User className="w-2.5 h-2.5" />
                      ) : (
                        <Users className="w-2.5 h-2.5" />
                      )}
                      {entry.speaker}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      ({entry.role})
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <span className="text-[10px] text-slate-500 font-mono">
                      {entry.timestamp}
                    </span>
                    {isProductOwner && (
                      <button
                        onClick={() => onRemoveEntry(entry.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 hover:text-rose-400 text-slate-500 transition cursor-pointer"
                        title="Remove statement"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>

                <p className="text-xs text-slate-200 leading-relaxed pl-1">
                  {entry.text}
                </p>
              </div>
            );
          })
        )}

        {liveTranscript && (
          <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/40 text-xs text-cyan-200 animate-pulse flex items-start gap-2">
            <Mic className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] font-semibold text-cyan-400 uppercase tracking-wider block">
                {username} (Speaking...)
              </span>
              <p className="text-xs italic text-slate-200">{liveTranscript}...</p>
            </div>
          </div>
        )}

        <div ref={transcriptBottomRef} />
      </div>

      {/* Manual Note Input */}
      <form
        onSubmit={onManualSubmit}
        className="p-3 border-t border-cyan-500/20 bg-[#0a101f]"
      >
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={manualInput}
            onChange={(e) => setManualInput(e.target.value)}
            placeholder="Dictate or type meeting dialogue/note..."
            className="flex-1 bg-slate-900/90 border border-slate-700/80 focus:border-cyan-400 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 outline-none transition"
          />
          <button
            type="submit"
            disabled={!manualInput.trim()}
            className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-xs font-semibold text-white transition flex items-center gap-1 cursor-pointer shrink-0"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </form>

      {/* Role-Specific Action Footer */}
      <div className="p-4 border-t border-cyan-500/20 bg-[#080d19]">
        {isProductOwner ? (
          <button
            onClick={onFinish}
            disabled={finishing}
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition cursor-pointer disabled:opacity-50"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            {finishing ? (
              <>
                <Cpu className="w-4 h-4 animate-spin text-white" />
                <span>Extracting with LangGraph...</span>
              </>
            ) : (
              <>
                <FileCheck2 className="w-4 h-4" />
                <span>
                  Finish Meeting &amp; Review Requirements ({transcriptLog.length})
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        ) : (
          <div className="flex flex-col gap-2">
            <button
              onClick={onClientConfirm}
              disabled={clientConfirmed || transcriptLog.length === 0}
              className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer ${
                clientConfirmed
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                  : "bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/20"
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {clientConfirmed
                  ? "Discussion Points Confirmed"
                  : "Confirm Discussion Points"}
              </span>
            </button>
            <p className="text-[10px] text-slate-500 text-center">
              When the Product Owner finishes, you will receive a notification to
              review and approve the extracted requirements.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
