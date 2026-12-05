import React from "react";
import {
  AlertTriangle,
  CheckCheck,
  CheckCircle2,
  Info,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";

export default function RequirementReviewList({
  items,
  counts,
  loading,
  editingId,
  editingText,
  setEditingText,
  showAddInput,
  setShowAddInput,
  newText,
  setNewText,
  startEdit,
  cancelEdit,
  saveEdit,
  toggleDelete,
  handleKeep,
  handleAddNew,
  handleSubmitReview,
}) {
  return (
    <>
      <div className="p-8 rounded-3xl bg-[#0f172a]/90 border border-white/10 shadow-2xl backdrop-blur-xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
              <Sparkles size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                System Requirements
              </h3>
              <p className="text-xs text-gray-400">
                Keep, edit, remove, or add requirements
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {counts.reviewNeeded > 0 && (
              <span className="text-[11px] font-semibold text-amber-300 bg-amber-500/20 px-2.5 py-1 rounded-full border border-amber-400/40 flex items-center gap-1.5 animate-pulse">
                <AlertTriangle size={12} />
                {counts.reviewNeeded} Needs Attention
              </span>
            )}
            <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-400/20">
              {counts.kept} Kept
            </span>
            {counts.edited > 0 && (
              <span className="text-[11px] font-semibold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-400/20">
                {counts.edited} Edited
              </span>
            )}
            {counts.added > 0 && (
              <span className="text-[11px] font-semibold text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-400/20">
                {counts.added} Added
              </span>
            )}
            {counts.deleted > 0 && (
              <span className="text-[11px] font-semibold text-red-400 bg-red-500/10 px-2.5 py-1 rounded-full border border-red-400/20">
                {counts.deleted} Deleted
              </span>
            )}
            <button
              onClick={() => setShowAddInput((v) => !v)}
              className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-purple-500/15 border border-purple-400/30 hover:border-purple-400/60 text-purple-300 text-xs font-semibold transition cursor-pointer ml-1"
            >
              <Plus size={14} /> Add
            </button>
          </div>
        </div>

        {showAddInput && (
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-purple-500/10 border border-purple-400/30">
            <textarea
              autoFocus
              rows={2}
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              placeholder="Describe the new requirement..."
              className="flex-1 bg-transparent text-sm text-white placeholder-gray-500 resize-none focus:outline-none leading-relaxed"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleAddNew();
                }
                if (e.key === "Escape") {
                  setShowAddInput(false);
                  setNewText("");
                }
              }}
            />
            <div className="flex gap-2 mt-0.5">
              <button
                onClick={handleAddNew}
                className="p-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white transition cursor-pointer"
                title="Save"
              >
                <Save size={14} />
              </button>
              <button
                onClick={() => {
                  setShowAddInput(false);
                  setNewText("");
                }}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 transition cursor-pointer"
                title="Cancel"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        )}

        {items.length === 0 ? (
          <div className="py-12 text-center text-gray-400 space-y-3">
            <Info size={32} className="mx-auto text-gray-500" />
            <p className="text-sm">No requirements found for this session.</p>
          </div>
        ) : (
          <div className="space-y-3 pt-1">
            {items.map((item, idx) => {
              const isEditing = editingId === item.id;
              const isEdited =
                !item.isNew &&
                !item.deleted &&
                item.text !== item.originalText;
              const isKept = !item.deleted && !item.isNew && !isEdited;

              return (
                <div
                  key={item.id}
                  className={`p-5 rounded-2xl border transition-all duration-300 flex items-start gap-4 shadow-lg group ${
                    item.deleted
                      ? "bg-red-500/5 border-red-500/20 opacity-50"
                      : isEdited
                        ? "bg-amber-500/5 border-amber-400/30 hover:border-amber-400/50"
                        : item.isNew
                          ? "bg-purple-500/8 border-purple-400/30 hover:border-purple-400/50"
                          : isEditing
                            ? "bg-cyan-500/10 border-cyan-400/40"
                            : item.needs_review
                              ? "bg-amber-500/8 border-amber-400/40 hover:border-amber-400/70 shadow-amber-500/5"
                              : "bg-white/5 hover:bg-cyan-500/10 border-white/10 hover:border-cyan-400/40"
                  }`}
                >
                  <div
                    className={`mt-0.5 shrink-0 flex items-center justify-center h-6 w-6 rounded-full font-bold text-xs ${
                      item.deleted
                        ? "bg-red-500/20 text-red-400"
                        : item.isNew
                          ? "bg-purple-500/20 text-purple-300"
                          : isEdited
                            ? "bg-amber-500/20 text-amber-300"
                            : "bg-emerald-500/20 text-emerald-300"
                    }`}
                  >
                    {item.deleted ? (
                      <Trash2 size={11} />
                    ) : isKept ? (
                      <CheckCheck size={12} />
                    ) : (
                      idx + 1
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    {isEditing ? (
                      <textarea
                        autoFocus
                        rows={3}
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        className="w-full bg-transparent text-sm text-white resize-none focus:outline-none leading-relaxed border-b border-cyan-400/40 pb-1"
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            saveEdit(item.id);
                          }
                          if (e.key === "Escape") cancelEdit();
                        }}
                      />
                    ) : (
                      <p
                        className={`text-sm leading-relaxed ${
                          item.deleted
                            ? "line-through text-gray-500"
                            : "text-gray-100"
                        }`}
                      >
                        {item.text}
                      </p>
                    )}

                    {item.needs_review && !item.deleted && (
                      <div className="mt-3 p-3 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-200 flex items-start gap-2.5">
                        <AlertTriangle
                          size={15}
                          className="shrink-0 text-amber-400 mt-0.5"
                        />
                        <div>
                          <span className="font-bold uppercase tracking-wider text-amber-300 mr-2">
                            Attention (
                            {item.issue_type || "Clarification Needed"}):
                          </span>
                          <span className="text-gray-200 leading-relaxed">
                            {item.review_reason}
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      {item.needs_review && !item.deleted && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 flex items-center gap-1">
                          <AlertTriangle size={9} />
                          {item.issue_type?.toUpperCase() || "NEEDS REVIEW"}
                        </span>
                      )}
                      {isKept && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/20">
                          KEEP
                        </span>
                      )}
                      {item.isNew && !item.deleted && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/20">
                          ADD
                        </span>
                      )}
                      {isEdited && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/20">
                          EDITED
                        </span>
                      )}
                      {item.deleted && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-400/20">
                          DELETE
                        </span>
                      )}
                    </div>
                  </div>

                  <div
                    className={`flex items-center gap-1.5 shrink-0 transition-opacity duration-200 ${
                      isEditing
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    {isEditing ? (
                      <>
                        <button
                          onClick={() => saveEdit(item.id)}
                          className="p-2 rounded-xl bg-cyan-600/80 hover:bg-cyan-500 text-white transition cursor-pointer"
                          title="Save"
                        >
                          <Save size={14} />
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 transition cursor-pointer"
                          title="Cancel"
                        >
                          <X size={14} />
                        </button>
                      </>
                    ) : (
                      <>
                        {(isEdited || item.deleted) && (
                          <button
                            onClick={() => handleKeep(item.id)}
                            className="p-2 rounded-xl bg-white/5 hover:bg-emerald-500/20 hover:text-emerald-300 text-gray-400 transition cursor-pointer"
                            title="Keep Original (Revert to Keep)"
                          >
                            <RotateCcw size={14} />
                          </button>
                        )}
                        {!item.deleted && (
                          <button
                            onClick={() => startEdit(item)}
                            className="p-2 rounded-xl bg-white/5 hover:bg-cyan-500/20 hover:text-cyan-300 text-gray-400 transition cursor-pointer"
                            title="Edit Requirement"
                          >
                            <Pencil size={14} />
                          </button>
                        )}
                        {!item.deleted ? (
                          <button
                            onClick={() => toggleDelete(item.id)}
                            className="p-2 rounded-xl bg-white/5 hover:bg-red-500/20 hover:text-red-400 text-gray-400 transition cursor-pointer"
                            title="Delete Requirement"
                          >
                            <Trash2 size={14} />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleKeep(item.id)}
                            className="p-2 rounded-xl bg-white/5 hover:bg-emerald-500/20 hover:text-emerald-300 text-gray-400 transition cursor-pointer"
                            title="Restore Requirement"
                          >
                            <RotateCcw size={14} />
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Action Bar */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/95 border border-cyan-500/40 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
            <ShieldCheck size={26} />
          </div>
          <div>
            <h4 className="font-bold text-white text-base">Ready to proceed?</h4>
            <p className="text-xs text-gray-400">
              Review your changes, then submit to analyze and reconcile.
            </p>
          </div>
        </div>
        <button
          onClick={handleSubmitReview}
          disabled={loading}
          className="w-full md:w-auto flex items-center justify-center gap-2 px-10 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(34,211,238,0.4)] transition duration-300 cursor-pointer disabled:opacity-50"
        >
          {loading ? (
            <>
              <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
              Analyzing Changes...
            </>
          ) : (
            <>
              <CheckCircle2 size={18} />
              Submit Review
            </>
          )}
        </button>
      </div>
    </>
  );
}
