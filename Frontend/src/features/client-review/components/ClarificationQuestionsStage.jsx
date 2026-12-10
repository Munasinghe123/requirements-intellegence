import React from "react";
import { AlertTriangle, HelpCircle, Send } from "lucide-react";

export default function ClarificationQuestionsStage({
  questions,
  answers,
  loading,
  attemptedAnswersSubmit,
  onAnswerChange,
  onBackToReview,
  onSubmitAnswers,
}) {
  const remainingCount = questions.filter((q) => !answers[q.id]?.trim()).length;

  return (
    <div className="p-8 rounded-3xl bg-[#0f172a]/90 border border-amber-500/30 shadow-2xl backdrop-blur-xl space-y-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/30">
            <HelpCircle size={20} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">
              Clarification Required
            </h3>
            <p className="text-xs text-gray-400">
              Please answer the questions below to finalize requirement details
            </p>
          </div>
        </div>
        <span className="text-xs font-semibold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-400/20">
          {questions.length} Questions
        </span>
      </div>

      <div className="space-y-6 pt-2">
        {questions.map((q, idx) => {
          const isUnanswered = attemptedAnswersSubmit && !answers[q.id]?.trim();
          return (
            <div
              key={q.id || idx}
              id={`question-card-${q.id}`}
              className={`p-6 rounded-2xl border space-y-4 shadow-lg transition-all ${
                isUnanswered
                  ? "bg-amber-950/25 border-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.25)] ring-1 ring-amber-400"
                  : "bg-white/5 border-white/10 hover:border-amber-400/30"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`shrink-0 h-6 w-6 rounded-full flex items-center justify-center font-bold text-xs ${
                    isUnanswered
                      ? "bg-amber-500 text-black font-extrabold"
                      : "bg-amber-500/20 text-amber-300"
                  }`}
                >
                  {idx + 1}
                </div>
                <div className="space-y-1 w-full">
                  <h4 className="text-sm font-semibold text-white leading-relaxed">
                    {q.question}
                  </h4>
                  {q.reason && (
                    <p className="text-xs text-amber-300/80 leading-relaxed">
                      Context: {q.reason}
                    </p>
                  )}
                  {q.requirement_text && (
                    <div className="mt-2.5 p-3 rounded-xl bg-black/40 border border-white/10 text-xs text-cyan-200/90 leading-relaxed flex items-start gap-2">
                      <span className="shrink-0 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                        {q.client_action === "added"
                          ? "Added"
                          : q.client_action === "deleted"
                            ? "Deleted"
                            : "Edited"}
                      </span>
                      <span className="italic">"{q.requirement_text}"</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pl-9 space-y-3">
                {Array.isArray(q.suggested_options) &&
                  q.suggested_options.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span className="text-[11px] font-medium text-gray-400 mr-1">
                        Suggested:
                      </span>
                      {q.suggested_options.map((opt, optIdx) => (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => onAnswerChange(q.id, opt)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${
                            answers[q.id] === opt
                              ? "bg-amber-500/25 text-amber-300 border-amber-400/60 shadow-[0_0_12px_rgba(245,158,11,0.2)]"
                              : "bg-white/5 hover:bg-white/10 text-gray-300 border-white/10 hover:border-white/20"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                <textarea
                  rows={3}
                  value={answers[q.id] || ""}
                  onChange={(e) => onAnswerChange(q.id, e.target.value)}
                  placeholder="Type or select a suggested option above..."
                  className={`w-full p-4 rounded-xl bg-black/40 border text-white text-sm transition resize-none placeholder-gray-500 leading-relaxed focus:outline-none ${
                    isUnanswered
                      ? "border-amber-400/80 focus:border-amber-300 ring-1 ring-amber-400/50"
                      : "border-white/10 focus:border-amber-400"
                  }`}
                />

                {isUnanswered && (
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-400 animate-pulse pt-0.5">
                    <AlertTriangle size={13} />
                    Please choose a suggested option or type an answer to this
                    question.
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {attemptedAnswersSubmit && remainingCount > 0 && (
        <div className="flex items-center gap-2.5 p-4 rounded-2xl bg-amber-500/10 border border-amber-400/40 text-amber-300 text-xs font-medium animate-in fade-in duration-200">
          <AlertTriangle
            size={18}
            className="shrink-0 text-amber-400 animate-bounce"
          />
          <span>
            Please answer all clarification questions above (
            <strong>
              {remainingCount} of {questions.length} questions remaining
            </strong>
            ) before submitting.
          </span>
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-white/10">
        <button
          onClick={onBackToReview}
          className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-semibold transition cursor-pointer"
        >
          Back to Review
        </button>
        <button
          onClick={onSubmitAnswers}
          disabled={loading}
          className="flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-500 to-emerald-600 hover:from-amber-400 hover:to-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(245,158,11,0.4)] transition duration-300 cursor-pointer disabled:opacity-50"
        >
          {loading ? (
            <>
              <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
              Reconciling...
            </>
          ) : (
            <>
              <Send size={16} />
              Submit Clarifications
            </>
          )}
        </button>
      </div>
    </div>
  );
}
