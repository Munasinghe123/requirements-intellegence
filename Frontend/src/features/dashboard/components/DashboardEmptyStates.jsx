import React from "react";
import { FolderGit2 } from "lucide-react";

export function ProductOwnerEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 space-y-4">
      <div className="p-5 rounded-3xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 shadow-[0_0_30px_rgba(34,211,238,0.2)]">
        <FolderGit2 size={44} />
      </div>
      <h2
        style={{ fontFamily: "Orbitron, sans-serif" }}
        className="text-3xl font-bold uppercase text-white"
      >
        Project <span className="text-cyan-300">Workspace</span>
      </h2>
      <p className="text-gray-400 max-w-md text-sm">
        Select a project from the sidebar to manage requirements elicitation and
        review client feedback.
      </p>
    </div>
  );
}

export function ClientEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 space-y-4">
      <div className="p-5 rounded-3xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 shadow-[0_0_30px_rgba(34,211,238,0.2)]">
        <FolderGit2 size={44} />
      </div>
      <h2
        style={{ fontFamily: "Orbitron, sans-serif" }}
        className="text-3xl font-bold uppercase text-white"
      >
        Project <span className="text-cyan-300">Review</span>
      </h2>
      <p className="text-gray-400 max-w-md text-sm">
        You will be notified for the projects that are ready for your review.
        Please select a project from the sidebar to view the requirements and
        provide your feedback.
      </p>
    </div>
  );
}

export function ProjectNotFoundState({ onBack }) {
  return (
    <div className="text-center text-gray-500 space-y-3">
      <p className="text-xl font-medium text-gray-400">Project not found</p>
      <p className="text-sm text-gray-500">
        The requested project could not be found or has been moved.
      </p>
      <button
        type="button"
        onClick={onBack}
        className="px-5 py-2.5 rounded-full border border-cyan-400/40 bg-cyan-500/10 text-cyan-300 text-xs font-semibold uppercase tracking-wider hover:bg-cyan-500/20 transition cursor-pointer"
      >
        Back to Workspace
      </button>
    </div>
  );
}
