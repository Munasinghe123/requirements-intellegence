import React from "react";
import { CheckCircle2 } from "lucide-react";

export default function ReviewCompletedStage({ finishing, onGoToDashboard }) {
  return (
    <div className="p-12 rounded-3xl bg-[#0f172a]/90 border border-emerald-500/40 shadow-2xl backdrop-blur-xl text-center space-y-6">
      <div className="h-16 w-16 mx-auto rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
        <CheckCircle2 size={36} />
      </div>
      <div className="space-y-2">
        <h3 className="text-2xl font-bold text-white">
          Review &amp; Clarification Complete
        </h3>
        <p className="text-gray-400 text-sm max-w-md mx-auto">
          All client changes have been validated, questions answered, and final
          requirements reconciled into the project.
        </p>
      </div>
      <div className="flex justify-center pt-2">
        <button
          onClick={onGoToDashboard}
          disabled={finishing}
          className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs uppercase tracking-wider transition cursor-pointer shadow-lg disabled:opacity-50"
        >
          {finishing ? (
            <>
              <div className="animate-spin h-3.5 w-3.5 border-2 border-white border-t-transparent rounded-full" />
              <span>Returning to Dashboard...</span>
            </>
          ) : (
            <span>Return to Dashboard</span>
          )}
        </button>
      </div>
    </div>
  );
}
