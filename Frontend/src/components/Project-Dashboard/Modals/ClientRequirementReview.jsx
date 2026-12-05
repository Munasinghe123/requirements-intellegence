import React from "react";
import { X } from "lucide-react";
import { useClientReview } from "../../../features/client-review/hooks/useClientReview";
import {
  FloatingReviewNotice,
  InlineReviewAlert,
} from "../../../features/client-review/components/ReviewStageNotice";
import RequirementReviewList from "../../../features/client-review/components/RequirementReviewList";
import ClarificationQuestionsStage from "../../../features/client-review/components/ClarificationQuestionsStage";
import ReviewCompletedStage from "../../../features/client-review/components/ReviewCompletedStage";

export default function ClientRequirementReview({ onClose, projectId }) {
  const review = useClientReview({ projectId, onClose });

  if (review.fetching) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-400 mb-4" />
        <p className="text-cyan-300 font-medium animate-pulse">
          Loading Requirements...
        </p>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <FloatingReviewNotice stage={review.stage} />

      <div className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-cyan-400/20 bg-[#080A14] shadow-[0_0_60px_rgba(34,211,238,0.2)]">
        <div className="overflow-y-auto custom-scrollbar p-4 md:p-8">
          <div className="mx-auto max-w-4xl space-y-8">
            {/* Header */}
            <div className="relative p-8 rounded-3xl bg-[#0f172a]/90 border border-cyan-500/30 shadow-2xl backdrop-blur-xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <button
                    type="button"
                    onClick={
                      review.stage === "completed"
                        ? review.handleGoToDashboard
                        : onClose
                    }
                    className="fixed right-8 top-6 z-[110] rounded-full border border-white/10 bg-black/60 p-2 text-gray-400 backdrop-blur-md transition hover:bg-white/10 hover:text-white"
                    aria-label="Close requirements review"
                  >
                    <X size={20} />
                  </button>
                  <h1
                    style={{ fontFamily: "Orbitron, sans-serif" }}
                    className="text-3xl md:text-4xl font-extrabold text-white"
                  >
                    {review.stage === "questions" ? (
                      <>
                        Clarification{" "}
                        <span className="text-amber-400">Questions</span>
                      </>
                    ) : review.stage === "completed" ? (
                      <>
                        Review{" "}
                        <span className="text-emerald-400">Completed</span>
                      </>
                    ) : (
                      <>
                        Requirements{" "}
                        <span className="text-cyan-300">Review</span>
                      </>
                    )}
                  </h1>
                </div>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed max-w-3xl">
                {review.stage === "questions"
                  ? "Our analysis identified a few points that need your clarification. Please answer below to finalize requirements."
                  : review.stage === "completed"
                    ? "Thank you! Your requirements and answers have been processed and reconciled."
                    : "Review the requirements below. You can keep, edit, delete, or add new requirements before submitting your review."}
              </p>
            </div>

            <InlineReviewAlert stage={review.stage} />

            {review.stage === "review" && (
              <RequirementReviewList
                items={review.items}
                counts={review.counts}
                loading={review.loading}
                editingId={review.editingId}
                editingText={review.editingText}
                setEditingText={review.setEditingText}
                showAddInput={review.showAddInput}
                setShowAddInput={review.setShowAddInput}
                newText={review.newText}
                setNewText={review.setNewText}
                startEdit={review.startEdit}
                cancelEdit={review.cancelEdit}
                saveEdit={review.saveEdit}
                toggleDelete={review.toggleDelete}
                handleKeep={review.handleKeep}
                handleAddNew={review.handleAddNew}
                handleSubmitReview={review.handleSubmitReview}
              />
            )}

            {review.stage === "questions" && (
              <ClarificationQuestionsStage
                questions={review.questions}
                answers={review.answers}
                loading={review.loading}
                attemptedAnswersSubmit={review.attemptedAnswersSubmit}
                onAnswerChange={review.handleAnswerChange}
                onBackToReview={() => review.setStage("review")}
                onSubmitAnswers={review.handleSubmitAnswers}
              />
            )}

            {review.stage === "completed" && (
              <ReviewCompletedStage
                finishing={review.finishing}
                onGoToDashboard={review.handleGoToDashboard}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
