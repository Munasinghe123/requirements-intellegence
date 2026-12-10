import React from "react";
import { Clock } from "lucide-react";

export function FloatingReviewNotice({ stage }) {
  if (stage !== "review" && stage !== "questions") return null;

  return (
    <div
      className="fixed top-5 left-1/2 -translate-x-1/2 z-[150] w-[92%] max-w-lg pointer-events-auto animate-in fade-in slide-in-from-top-4 duration-300"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-3.5 px-5 py-3 rounded-2xl bg-[#090D1A]/95 border border-amber-400/50 shadow-[0_0_35px_rgba(245,158,11,0.35)] backdrop-blur-xl">
        <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/40 shadow-[0_0_12px_rgba(245,158,11,0.25)]">
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400" />
          </span>
          <Clock
            size={16}
            className="animate-spin"
            style={{ animationDuration: "5s" }}
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/30">
              Notification
            </span>
            <span className="text-[11px] text-gray-400">
              {stage === "questions" ? "Clarifications Stage" : "Review Stage"}
            </span>
          </div>
          <p className="text-xs md:text-sm font-semibold text-white tracking-wide mt-0.5 truncate">
            Please wait until the process is complete.
          </p>
        </div>
      </div>
    </div>
  );
}

export function InlineReviewAlert({ stage }) {
  if (stage !== "review" && stage !== "questions") return null;

  return (
    <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-amber-200 shadow-[0_0_20px_rgba(245,158,11,0.15)] animate-in fade-in duration-300">
      <div className="p-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/30 shrink-0">
        <Clock
          size={18}
          className="animate-spin text-amber-400"
          style={{ animationDuration: "4s" }}
        />
      </div>
      <div className="flex-1">
        <h4 className="text-xs md:text-sm font-bold text-amber-300 uppercase tracking-wide">
          Please wait until the process is complete.
        </h4>
        <p className="text-xs text-gray-300 mt-0.5">
          {stage === "questions"
            ? "Clarification questions are currently required. Please answer all questions below to finalize requirement reconciliation."
            : "Requirements are currently being reviewed. Submit your changes to analyze and reconcile."}
        </p>
      </div>
    </div>
  );
}
