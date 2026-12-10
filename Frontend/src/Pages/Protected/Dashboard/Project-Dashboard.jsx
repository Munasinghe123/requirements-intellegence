import React from "react";
import ProjectSidebar from "../../../components/Project-Dashboard/ProjectSidebar";
import SelectModeModal from "../../../components/Project-Dashboard/Modals/SelectModeModal";
import UploadModal from "../../../components/Project-Dashboard/Modals/UploadModal";
import EmptyProjectState from "../../../components/Project-Dashboard/Modals/EmptyProjectState";
import CreateProjectModal from "../../../components/Project-Dashboard/Modals/CreateProjectModal";
import ClientRequirementReview from "../../../components/Project-Dashboard/Modals/ClientRequirementReview";
import { useProjectDashboard } from "../../../features/dashboard/hooks/useProjectDashboard";
import {
  ClientEmptyState,
  ProductOwnerEmptyState,
  ProjectNotFoundState,
} from "../../../features/dashboard/components/DashboardEmptyStates";
import ActiveProjectCard from "../../../features/dashboard/components/ActiveProjectCard";
import FinalRequirementsModal from "../../../features/dashboard/components/FinalRequirementsModal";

export default function ProjectDashboard() {
  const dashboard = useProjectDashboard();
  const { currentUser, safeProjects, projectId, activeProject } = dashboard;

  if (dashboard.loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-[#080A14] text-cyan-300">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent" />
          <p className="text-sm font-medium tracking-wider uppercase text-gray-400">
            Loading projects...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#080A14] text-white">
      <ProjectSidebar
        projects={safeProjects}
        activeProjectId={projectId}
        userRole={currentUser?.role}
        onCreateProject={() => dashboard.setShowCreateProject(true)}
      />

      <main className="min-w-0 flex-1 overflow-y-auto custom-scrollbar">
        <div className="flex min-h-full items-center justify-center py-10 px-4 md:px-8">
          {(currentUser?.role === "USER" || !currentUser?.role) &&
          safeProjects.length === 0 ? (
            <EmptyProjectState
              onCreateProject={() => dashboard.setShowCreateProject(true)}
            />
          ) : !projectId && currentUser?.role === "PRODUCT_OWNER" ? (
            <ProductOwnerEmptyState />
          ) : !projectId && currentUser?.role === "CLIENT" ? (
            <ClientEmptyState />
          ) : !activeProject && currentUser?.role === "PRODUCT_OWNER" ? (
            <ProjectNotFoundState onBack={dashboard.goToWorkspace} />
          ) : (
            <ActiveProjectCard
              activeProject={activeProject}
              userRole={currentUser?.role}
              analysisStatus={dashboard.analysisStatus}
              onStartAnalysis={() => dashboard.setShowSelectMode(true)}
              onOpenViewRequirements={dashboard.handleOpenViewRequirements}
              onOpenClientReview={() =>
                dashboard.setShowClientReviewModal(true)
              }
            />
          )}
        </div>
      </main>

      {dashboard.showClientReviewModal && (
        <ClientRequirementReview
          onClose={dashboard.handleCloseClientReview}
          projectId={projectId}
        />
      )}

      {dashboard.showSelectMode && (
        <SelectModeModal
          onClose={() => dashboard.setShowSelectMode(false)}
          onSelectMode={dashboard.handleSelectMode}
        />
      )}

      {dashboard.showUpload && (
        <UploadModal
          onClose={() => dashboard.setShowUpload(false)}
          projectId={projectId}
          onSubmit={dashboard.handleUploadComplete}
        />
      )}

      {dashboard.showCreateProject && (
        <CreateProjectModal
          onClose={() => dashboard.setShowCreateProject(false)}
          onCreated={dashboard.handleProjectCreated}
        />
      )}

      {dashboard.showFinalRequirements && (
        <FinalRequirementsModal
          loading={dashboard.finalRequirementsLoading}
          projectFinalRequirements={dashboard.projectFinalRequirements}
          totalRequirementsCount={dashboard.totalRequirementsCount}
          onClose={() => dashboard.setShowFinalRequirements(false)}
        />
      )}
    </div>
  );
}
