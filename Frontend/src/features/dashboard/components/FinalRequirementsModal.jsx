import React from "react";
import { FileText } from "lucide-react";

export default function FinalRequirementsModal({
  loading,
  projectFinalRequirements,
  totalRequirementsCount,
  onClose,
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[85vh] w-[850px] max-w-full flex-col overflow-hidden rounded-3xl border border-cyan-400/30 bg-[#080d19] shadow-[0_0_60px_rgba(34,211,238,0.2)] text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-cyan-400/20 px-8 py-6 bg-gradient-to-r from-cyan-950/40 via-[#080d19] to-black">
          <div>
            <p className="text-xs uppercase tracking-[3px] text-cyan-300 font-semibold">
              Analysis Complete
            </p>
            <h2
              style={{ fontFamily: "Orbitron, sans-serif" }}
              className="mt-1 text-2xl md:text-3xl font-bold text-white tracking-wide"
            >
              Final Requirements
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-gray-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-8 py-6 custom-scrollbar space-y-8">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="h-10 w-10 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent mb-4" />
              <p className="text-sm font-semibold text-cyan-300 tracking-wide uppercase">
                Loading Extracted Requirements...
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Fetching latest verified software specifications
              </p>
            </div>
          ) : !projectFinalRequirements?.sections?.length ? (
            <div className="flex flex-col items-center justify-center py-16 text-center text-gray-400">
              <FileText size={40} className="text-gray-600 mb-3" />
              <p className="text-base font-semibold text-white">
                No Requirements Available
              </p>
              <p className="text-xs text-gray-500 mt-1 max-w-sm">
                The requirements extraction has completed, but no requirements
                were returned yet.
              </p>
            </div>
          ) : (
            projectFinalRequirements.sections.map((section) => (
              <div key={section.title} className="space-y-4">
                <h3
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                  className="text-lg md:text-xl font-semibold text-cyan-300 tracking-wide"
                >
                  {section.title}
                </h3>

                <div className="space-y-3.5">
                  {section.items?.map((item, index) => (
                    <div
                      key={item.id ?? index}
                      className="rounded-2xl border border-white/10 bg-[#0c1524]/70 hover:border-cyan-400/40 hover:bg-[#0c1524] transition-all p-5"
                    >
                      <div className="mb-2.5">
                        <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300 tracking-wider">
                          {item.id}
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed text-gray-200">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex shrink-0 items-center justify-between border-t border-cyan-400/20 bg-[#050b13] px-8 py-4">
          <div className="text-xs md:text-sm text-gray-400 font-medium">
            {totalRequirementsCount} Requirements Total
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/20 bg-white/5 hover:bg-white/10 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-gray-300 hover:text-white transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
