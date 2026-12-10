import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import api, { coreApi } from "../../../api/api";
import { updateUser } from "../../../Redux/UserSlice";
import { setCurrentProject } from "../../../Redux/ProjectSlice";
import { normalizeRequirementsSections } from "../utils/normalizeRequirements";

export function useProjectDashboard() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const currentUser = useSelector((state) => state.user.userInfo);

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [finalRequirements, setFinalRequirements] = useState({});
  const [showFinalRequirements, setShowFinalRequirements] = useState(false);
  const [finalRequirementsLoading, setFinalRequirementsLoading] =
    useState(false);

  const [showSelectMode, setShowSelectMode] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [showClientReviewModal, setShowClientReviewModal] = useState(
    () => new URLSearchParams(window.location.search).get("review") === "true",
  );

  const autoOpenedForMeeting = useRef(false);

  // Listen for custom open-client-review events
  useEffect(() => {
    const handleOpenReview = (e) => {
      if (!e.detail?.projectId || e.detail.projectId === projectId) {
        setShowClientReviewModal(true);
      }
    };

    window.addEventListener("reqintel:open-client-review", handleOpenReview);
    return () => {
      window.removeEventListener(
        "reqintel:open-client-review",
        handleOpenReview,
      );
    };
  }, [projectId]);

  // Fetch user projects and keep fresh on SSE notifications / tab focus
  useEffect(() => {
    const fetchProjects = async () => {
      if (!currentUser?.id) {
        setLoading(false);
        return;
      }

      try {
        const response = await coreApi.get(`/projects/user/${currentUser.id}`);
        setProjects(response.data?.projects ?? []);

        if (response.data?.role && response.data.role !== currentUser?.role) {
          dispatch(updateUser({ role: response.data.role }));
        }
      } catch (error) {
        console.error("Failed to fetch projects:", error);
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();

    const handleNewNotification = () => fetchProjects();
    const handleVisibility = () => {
      if (document.visibilityState === "visible") fetchProjects();
    };

    window.addEventListener("reqintel:new-notification", handleNewNotification);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener(
        "reqintel:new-notification",
        handleNewNotification,
      );
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [currentUser?.id, currentUser?.role, dispatch]);

  const safeProjects = useMemo(
    () => (Array.isArray(projects) ? projects : []),
    [projects],
  );

  const activeProject = useMemo(
    () => safeProjects.find((project) => project?.id === projectId),
    [safeProjects, projectId],
  );

  useEffect(() => {
    if (activeProject) {
      dispatch(setCurrentProject(activeProject));
    }
  }, [activeProject, dispatch]);

  const activeId = activeProject?.id;
  const analysisStatus =
    activeProject?.analysis_status ?? (activeProject?.status || "idle");

  const projectFinalRequirements = activeId ? finalRequirements[activeId] : null;
  const totalRequirementsCount =
    projectFinalRequirements?.sections?.reduce(
      (sum, sec) => sum + (sec.items?.length || 0),
      0,
    ) || 0;

  const handleOpenViewRequirements = useCallback(async () => {
    setShowFinalRequirements(true);
    const targetMeetingId =
      activeProject?.latest_meeting_id ||
      activeProject?.meeting_id ||
      activeProject?.thread_id ||
      activeId ||
      projectId;

    if (!targetMeetingId) return;

    if (finalRequirements[activeId]?.sections?.length > 0) {
      return;
    }

    setFinalRequirementsLoading(true);
    try {
      let res;
      try {
        res = await api.get(`/requirements/${targetMeetingId}`);
      } catch (err) {
        console.warn(
          "Direct requirements get failed, checking meetings endpoint:",
          err,
        );
        res = await api.get(`/meetings/${targetMeetingId}/review`);
      }

      const raw =
        res?.data?.final_requirements || res?.data?.requirements || res?.data;
      const sections = normalizeRequirementsSections(raw);

      setFinalRequirements((prev) => ({
        ...prev,
        [activeId]: { raw, sections },
      }));
    } catch (error) {
      console.error("Failed to load requirements for modal:", error);
    } finally {
      setFinalRequirementsLoading(false);
    }
  }, [activeProject, activeId, projectId, finalRequirements]);

  // Auto-open requirements modal when arriving from a completed live meeting
  useEffect(() => {
    if (
      location.state?.openRequirements &&
      !autoOpenedForMeeting.current &&
      (activeProject || projectId)
    ) {
      autoOpenedForMeeting.current = true;
      handleOpenViewRequirements();
    }
  }, [
    location.state?.openRequirements,
    activeProject,
    projectId,
    handleOpenViewRequirements,
  ]);

  const handleCloseClientReview = () => {
    setShowClientReviewModal(false);
    const url = new URL(window.location.href);
    if (url.searchParams.has("review")) {
      url.searchParams.delete("review");
      window.history.replaceState(
        {},
        "",
        url.pathname + (url.search ? url.search : ""),
      );
    }
  };

  const handleSelectMode = (mode) => {
    if (mode === "upload") {
      setShowUpload(true);
      setShowSelectMode(false);
    }
    if (mode === "meeting") {
      navigate(`/test-meeting?projectId=${projectId}&role=PRODUCT_OWNER`, {
        state: { projectId, role: "PRODUCT_OWNER" },
      });
    }
  };

  const handleUploadComplete = (data) => {
    const threadId = data.thread_id || data.meeting_id;
    setProjects((prev) => {
      const prevList = Array.isArray(prev) ? prev : [];
      return prevList.map((project) =>
        project.id === projectId
          ? {
              ...project,
              thread_id: threadId,
              latest_meeting_id: threadId,
              meeting_id: threadId,
              analysis_status: "waiting",
            }
          : project,
      );
    });

    setFinalRequirements((prev) => {
      const next = { ...prev };
      delete next[projectId];
      return next;
    });

    setShowUpload(false);
  };

  const handleProjectCreated = (data) => {
    setProjects((prev) => [
      ...(Array.isArray(prev) ? prev : []),
      data.project,
    ]);
    if (data.product_owner) {
      dispatch(updateUser(data.product_owner));
    }
    setShowCreateProject(false);
    navigate(`/project-dashboard/${data.project.id}`);
  };

  return {
    projectId,
    currentUser,
    loading,
    safeProjects,
    activeProject,
    analysisStatus,
    projectFinalRequirements,
    totalRequirementsCount,
    finalRequirementsLoading,
    showFinalRequirements,
    setShowFinalRequirements,
    showSelectMode,
    setShowSelectMode,
    showUpload,
    setShowUpload,
    showCreateProject,
    setShowCreateProject,
    showClientReviewModal,
    setShowClientReviewModal,
    handleOpenViewRequirements,
    handleCloseClientReview,
    handleSelectMode,
    handleUploadComplete,
    handleProjectCreated,
    goToWorkspace: () => navigate("/project-dashboard"),
  };
}
