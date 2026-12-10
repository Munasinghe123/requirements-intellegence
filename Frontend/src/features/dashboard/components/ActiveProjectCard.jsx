import React from "react";
import { FileText, Rocket } from "lucide-react";
import beehiveBg from "../../../Images/beehive-bg.png";
import requirmentsCard from "../../../Images/requirments-card.png";

export default function ActiveProjectCard({
  activeProject,
  userRole,
  analysisStatus,
  onStartAnalysis,
  onOpenViewRequirements,
  onOpenClientReview,
}) {
  const isOwnerOrUser =
    userRole === "PRODUCT_OWNER" || userRole === "USER" || !userRole;
  const isClient = userRole === "CLIENT";

  return (
    <div className="w-full max-w-4xl px-4 md:px-8 space-y-10">
      <h1
        style={{ fontFamily: "Orbitron, sans-serif" }}
        className="text-white text-center text-4xl md:text-5xl uppercase font-bold"
      >
        Awaiting <span className="text-cyan-300">Analysis</span>
      </h1>

      <div className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-800/80 via-cyan-950/80 to-black shadow-[0_0_50px_rgba(34,211,238,0.25)]">
        <img
          src={beehiveBg}
          alt=""
          className="pointer-events-none absolute -left-24 -top-24 w-[330px] opacity-20"
        />
        <img
          src={beehiveBg}
          alt=""
          className="pointer-events-none absolute -bottom-28 -right-24 z-0 w-[350px] rotate-180 opacity-20"
        />

        <div className="relative z-10 grid h-full grid-cols-1 md:grid-cols-2 px-8 md:px-14 py-8">
          <div className="flex h-full flex-col justify-between">
            <div>
              {activeProject?.created_at && (
                <span className="inline-flex w-fit items-center rounded-full border border-cyan-400/30 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-[0.25em] text-cyan-300">
                  {new Date(activeProject.created_at).toLocaleDateString(
                    "en-US",
                    { month: "short", day: "numeric", year: "numeric" },
                  )}
                </span>
              )}

              <div className="flex flex-1 flex-col justify-center py-6">
                <h1
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                  className="text-3xl md:text-4xl font-semibold capitalize tracking-wide text-white"
                >
                  {activeProject?.name}
                </h1>

                <div className="mt-2 h-0.5 w-28 bg-cyan-400" />

                <p className="mt-4 max-w-2xl text-sm md:text-base leading-relaxed text-white/70">
                  {activeProject?.description ||
                    "No description provided for this project."}
                </p>

                {isOwnerOrUser ? (
                  analysisStatus === "waiting" ? (
                    <>
                      <div className="mt-6 flex w-fit items-center gap-3 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-3.5 text-sm font-medium uppercase tracking-[2px] text-cyan-300">
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-cyan-300/20 border-t-cyan-300" />
                        Submitted for Review
                      </div>
                      <div className="mt-5 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={onOpenViewRequirements}
                          className="group relative flex w-[270px] justify-center items-center gap-3 cursor-pointer py-3.5 text-sm font-semibold uppercase tracking-[2px] text-cyan-300 rounded-full border border-cyan-400/60 bg-cyan-950/40 backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-cyan-300 hover:text-white hover:shadow-[0_0_25px_rgba(34,211,238,0.4)] active:scale-95"
                        >
                          <FileText
                            size={18}
                            className="text-cyan-400 group-hover:scale-110 transition-transform duration-300"
                          />
                          <span>View Requirements</span>
                        </button>
                      </div>
                    </>
                  ) : analysisStatus === "completed" ? (
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={onOpenViewRequirements}
                        className="group relative flex w-[270px] justify-center items-center gap-3 cursor-pointer py-3.5 text-sm font-semibold uppercase tracking-[2px] text-cyan-300 rounded-full border border-cyan-400/60 bg-cyan-950/40 backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-cyan-300 hover:text-white hover:shadow-[0_0_25px_rgba(34,211,238,0.4)] active:scale-95"
                      >
                        <FileText
                          size={18}
                          className="text-cyan-400 group-hover:scale-110 transition-transform duration-300"
                        />
                        <span>View Requirements</span>
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={onStartAnalysis}
                      type="button"
                      className="group relative mt-6 flex w-fit items-center gap-3 cursor-pointer px-6 py-3.5 text-sm font-medium uppercase tracking-[2px] text-white rounded-full border border-cyan-400/60 bg-black backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-cyan-200 hover:shadow-[0_0_25px_rgba(34,211,238,0.5)] active:scale-95"
                    >
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
                      <Rocket
                        size={17}
                        className="relative z-10 text-cyan-300 group-hover:text-white transition-colors"
                      />
                      <span className="relative z-10 font-semibold tracking-[2px]">
                        Start Analysis
                      </span>
                    </button>
                  )
                ) : isClient ? (
                  analysisStatus === "completed" ||
                  activeProject?.meeting_status === "completed" ? (
                    <div className="mt-5 flex items-center gap-3 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm">
                      <div>
                        <p className="font-semibold text-emerald-300">
                          Requirements Approved
                        </p>
                        <p className="text-white/60 text-xs mt-0.5">
                          Your review is complete. Requirements have been
                          confirmed.
                        </p>
                      </div>
                    </div>
                  ) : analysisStatus === "waiting" ||
                    activeProject?.meeting_status === "ready_for_review" ? (
                    <div className="mt-5 space-y-3">
                      <div className="flex items-center gap-3 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-sm">
                        <div>
                          <p className="font-semibold text-cyan-300">
                            Requirements Ready for Review
                          </p>
                          <p className="text-white/60 text-xs mt-0.5">
                            Initial requirements have been generated. Review,
                            edit, clarify questions, and approve the scope.
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={onOpenClientReview}
                        className="flex w-fit items-center gap-3 rounded-full border border-cyan-400/60 bg-black px-6 py-3.5 text-sm font-medium uppercase tracking-[2px] text-cyan-300 transition-all duration-300 hover:border-cyan-200 hover:text-white hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] cursor-pointer"
                      >
                        Review Requirements
                      </button>
                    </div>
                  ) : (
                    <div className="mt-5 space-y-3">
                      <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-xs text-gray-300 space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                          <p className="font-medium text-white text-sm">
                            Awaiting Requirements Analysis
                          </p>
                        </div>
                        <p className="text-gray-400 leading-relaxed">
                          The Product Owner is currently capturing and analyzing
                          requirements for this project. Once the requirement
                          specifications are compiled, you will be invited here
                          to review, refine, clarify questions, and approve the
                          agreed scope.
                        </p>
                      </div>
                    </div>
                  )
                ) : null}
              </div>
            </div>
          </div>

          <div className="absolute inset-y-0 right-0 flex w-[45%] items-end justify-end pointer-events-none">
            <img
              src={requirmentsCard}
              alt="Requirements analysis"
              className="h-full w-full object-contain object-right-bottom opacity-75"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
