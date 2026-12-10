import { useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import api, { notificationApi } from "../../../api/api";
import { buildReviewPayload, parseReviewItems } from "../utils/reviewPayload";

export function useClientReview({ projectId, onClose }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  // Inline CRUD state
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [showAddInput, setShowAddInput] = useState(false);
  const [newText, setNewText] = useState("");

  // Targeted HITL questions state
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [stage, setStage] = useState("review"); // "review" | "questions" | "completed"
  const [finishing, setFinishing] = useState(false);
  const [attemptedAnswersSubmit, setAttemptedAnswersSubmit] = useState(false);

  const fetchReview = useCallback(async () => {
    if (!projectId) return;
    setFetching(true);
    try {
      const res = await api.get(`/meetings/${projectId}/review`);
      const viewData = res?.data?.client_view || res?.data?.requirements;
      if (viewData) {
        setItems(parseReviewItems(viewData));
      }

      try {
        const qRes = await api.get(`/meetings/${projectId}/questions`);
        if (qRes?.data?.questions?.length > 0) {
          setQuestions(qRes.data.questions);
          setStage("questions");
        }
      } catch {
        // Not in clarification stage yet
      }
    } catch (err) {
      console.error("Failed to load review:", err);
      toast.error("Could not load requirements. Please try again.");
    } finally {
      setFetching(false);
    }
  }, [projectId]);

  useEffect(() => {
    if (projectId) fetchReview();
  }, [projectId, fetchReview]);

  // CRUD actions
  const startEdit = (item) => {
    setEditingId(item.id);
    setEditingText(item.text);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText("");
  };

  const saveEdit = (id) => {
    if (!editingText.trim()) {
      toast.error("Requirement cannot be empty.");
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, text: editingText.trim() } : i)),
    );
    cancelEdit();
  };

  const toggleDelete = (id) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, deleted: !i.deleted } : i)),
    );
  };

  const handleKeep = (id) => {
    setItems((prev) =>
      prev.map((i) =>
        i.id === id
          ? { ...i, text: i.originalText || i.text, deleted: false }
          : i,
      ),
    );
    toast.success("Requirement marked as kept.");
  };

  const handleAddNew = () => {
    if (!newText.trim()) {
      toast.error("Please enter a requirement.");
      return;
    }
    setItems((prev) => [
      ...prev,
      {
        id: `new-${Date.now()}`,
        text: newText.trim(),
        originalText: "",
        deleted: false,
        isNew: true,
      },
    ]);
    setNewText("");
    setShowAddInput(false);
    toast.success("Requirement added.");
  };

  // Stage 1 submission
  const handleSubmitReview = async () => {
    const payload = buildReviewPayload(items);
    if (payload.length === 0) {
      toast.error("No requirements to submit.");
      return;
    }

    try {
      setLoading(true);
      const res = await api.post(`/meetings/${projectId}/review`, {
        items: payload,
      });

      const returnedQuestions = res.data?.questions || [];
      if (returnedQuestions.length > 0) {
        setQuestions(returnedQuestions);
        setStage("questions");
        toast.success(
          "Changes analyzed! Please answer a few clarification questions.",
        );
      } else {
        setStage("completed");
        toast.success("Review submitted! All changes reconciled successfully.");
      }
    } catch (err) {
      console.error("Submit failed:", err);
      toast.error(
        err?.response?.data?.detail || "Submit failed. Please check connection.",
      );
    } finally {
      setLoading(false);
    }
  };

  // Stage 2 submission
  const handleAnswerChange = (qId, val) => {
    setAnswers((prev) => ({ ...prev, [qId]: val }));
  };

  const handleSubmitAnswers = async () => {
    setAttemptedAnswersSubmit(true);
    const unAnswered = questions.filter((q) => !answers[q.id]?.trim());
    if (unAnswered.length > 0) {
      toast.error(
        `Please provide answers to all ${questions.length} clarification questions (${unAnswered.length} remaining).`,
        { duration: 4000 },
      );
      const el = document.getElementById(`question-card-${unAnswered[0].id}`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const payload = questions.map((q) => ({
      question_id: q.id,
      requirement_id: q.requirement_id,
      answer: answers[q.id].trim(),
    }));

    try {
      setLoading(true);
      await api.post(`/meetings/${projectId}/questions/answers`, {
        answers: payload,
      });
      setStage("completed");
      toast.success("Answers submitted and requirements reconciled!");
    } catch (err) {
      console.error("Failed to submit answers:", err);
      toast.error(
        err?.response?.data?.detail ||
          "Failed to submit answers. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // Stage 3 completion
  const handleGoToDashboard = async () => {
    if (finishing) return;
    setFinishing(true);

    try {
      if (projectId) {
        await notificationApi.post(
          `/notifications/project/${projectId}/client-reviewed`,
        );
      }
    } catch (e) {
      console.warn("Failed to notify product owner:", e);
    }

    onClose?.();

    const url = new URL(window.location.href);
    if (url.searchParams.has("review")) {
      url.searchParams.delete("review");
      window.history.replaceState(
        {},
        "",
        url.pathname + (url.search ? url.search : ""),
      );
    }

    const targetUrl = projectId
      ? `/project-dashboard/${projectId}`
      : "/project-dashboard";
    if (window.location.pathname === targetUrl && !window.location.search) {
      window.location.reload();
    } else {
      window.location.href = targetUrl;
    }
  };

  const counts = useMemo(
    () => ({
      kept: items.filter((i) => !i.deleted && !i.isNew && i.text === i.originalText)
        .length,
      edited: items.filter(
        (i) => !i.deleted && !i.isNew && i.text !== i.originalText,
      ).length,
      added: items.filter((i) => !i.deleted && i.isNew).length,
      deleted: items.filter((i) => i.deleted).length,
      reviewNeeded: items.filter((i) => !i.deleted && i.needs_review).length,
    }),
    [items],
  );

  return {
    items,
    loading,
    fetching,
    stage,
    setStage,
    counts,
    editingId,
    editingText,
    setEditingText,
    showAddInput,
    setShowAddInput,
    newText,
    setNewText,
    questions,
    answers,
    finishing,
    attemptedAnswersSubmit,
    startEdit,
    cancelEdit,
    saveEdit,
    toggleDelete,
    handleKeep,
    handleAddNew,
    handleSubmitReview,
    handleAnswerChange,
    handleSubmitAnswers,
    handleGoToDashboard,
  };
}
