import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocalParticipant, useRoomContext } from "@livekit/components-react";
import { RoomEvent } from "livekit-client";
import toast from "react-hot-toast";
import api from "../../../api/api";

export function useMeetingTranscript({
  projectId,
  roomName,
  userRole,
  username,
  onFinishMeeting,
}) {
  const navigate = useNavigate();
  const room = useRoomContext();
  const { isMicrophoneEnabled } = useLocalParticipant();

  const [transcriptLog, setTranscriptLog] = useState([]);
  const [manualListening, setManualListening] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState("");
  const [manualInput, setManualInput] = useState("");
  const [finishing, setFinishing] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedTranscript, setCopiedTranscript] = useState(false);
  const [clientConfirmed, setClientConfirmed] = useState(false);

  const recognitionRef = useRef(null);
  const transcriptBottomRef = useRef(null);
  const lastLoggedText = useRef("");

  const isProductOwner = userRole === "PRODUCT_OWNER" || userRole === "ba";
  const isListening = room?.localParticipant
    ? isMicrophoneEnabled
    : manualListening;

  useEffect(() => {
    transcriptBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [transcriptLog, liveTranscript]);

  // 1. Broadcast message over LiveKit Data Channel
  const broadcastMessage = useCallback(
    (type, data) => {
      if (!room?.localParticipant) return;
      try {
        const payload = new TextEncoder().encode(
          JSON.stringify({ type, data, sender: username, role: userRole }),
        );
        room.localParticipant.publishData(payload, { reliable: true });
      } catch (err) {
        console.warn("[LiveKit DataChannel] Broadcast error:", err);
      }
    },
    [room, username, userRole],
  );

  // 2. Listen to LiveKit Data Channel
  useEffect(() => {
    if (!room) return;

    const handleDataReceived = (payload) => {
      try {
        const decoded = new TextDecoder().decode(payload);
        const msg = JSON.parse(decoded);

        if (msg.type === "TRANSCRIPT_ENTRY" && msg.data) {
          setTranscriptLog((prev) => {
            if (prev.some((e) => e.id === msg.data.id)) return prev;
            return [...prev, msg.data];
          });
        } else if (msg.type === "CLIENT_CONFIRMED_SCOPE") {
          setClientConfirmed(true);
          toast.success(
            `${msg.sender || "Client"} confirmed the discussion points!`,
            { icon: "🎉", duration: 5000 },
          );
        } else if (msg.type === "MEETING_CONCLUDED") {
          toast.success(
            "Product Owner concluded the meeting! Opening requirements review...",
            { icon: "📋", duration: 3500 },
          );
          setTimeout(() => {
            if (projectId) {
              navigate(`/requirements-review/${projectId}`);
            } else if (msg.data?.meetingId) {
              navigate(`/requirements-review/${msg.data.meetingId}`);
            } else {
              navigate("/project-dashboard");
            }
          }, 2000);
        }
      } catch (err) {
        console.warn("[LiveKit DataChannel] Parse error:", err);
      }
    };

    room.on(RoomEvent.DataReceived, handleDataReceived);
    return () => {
      room.off(RoomEvent.DataReceived, handleDataReceived);
    };
  }, [room, projectId, navigate]);

  // 3. Append utterance to continuous transcript & broadcast to room
  const addTranscriptEntry = useCallback(
    (text, speakerName, role) => {
      const clean = (text || "").trim();
      if (!clean || clean === lastLoggedText.current) return;
      lastLoggedText.current = clean;

      const newEntry = {
        id: `utt-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        speaker:
          speakerName || username || (isProductOwner ? "Product Owner" : "Client"),
        role: role || (isProductOwner ? "Product Owner" : "Client"),
        text: clean,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      };

      setTranscriptLog((prev) => [...prev, newEntry]);
      broadcastMessage("TRANSCRIPT_ENTRY", newEntry);
    },
    [username, isProductOwner, broadcastMessage],
  );

  // 4. Web Speech API voice recognition synced with listening state
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          setLiveTranscript("");
          addTranscriptEntry(
            transcript,
            username,
            isProductOwner ? "Product Owner" : "Client",
          );
        } else {
          interim += transcript;
        }
      }
      if (interim) {
        setLiveTranscript(interim);
      }
    };

    recognition.onerror = (e) => {
      if (e.error !== "no-speech") {
        console.warn("Speech recognition error:", e.error);
      }
    };

    recognition.onend = () => {
      if (isListening) {
        try {
          recognition.start();
        } catch {
          // Ignore restart race when recognition is already running
        }
      }
    };

    recognitionRef.current = recognition;
    if (isListening) {
      try {
        recognition.start();
      } catch {
        // Ignore start race
      }
    }

    return () => {
      try {
        recognition.stop();
      } catch {
        // Ignore stop error on unmount
      }
    };
  }, [isListening, addTranscriptEntry, username, isProductOwner]);

  const toggleListening = async () => {
    if (room?.localParticipant) {
      const willEnable = !isMicrophoneEnabled;
      try {
        await room.localParticipant.setMicrophoneEnabled(willEnable);
        toast(willEnable ? "Microphone Unmuted" : "Microphone Muted", {
          icon: willEnable ? "🎙️" : "🔇",
        });
      } catch (err) {
        console.warn("Could not toggle microphone:", err);
        toast.error("Please grant microphone permissions in your browser.");
      }
    } else {
      setManualListening((prev) => !prev);
    }
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!manualInput.trim()) return;
    addTranscriptEntry(
      manualInput,
      username,
      isProductOwner ? "Product Owner" : "Client",
    );
    setManualInput("");
  };

  const removeTranscriptEntry = (entryId) => {
    setTranscriptLog((prev) => prev.filter((x) => x.id !== entryId));
  };

  const copyInviteLink = () => {
    const origin = window.location.origin;
    const clientLink = `${origin}/test-meeting?room=${roomName}&role=client${
      projectId ? `&projectId=${projectId}` : ""
    }`;
    navigator.clipboard.writeText(clientLink);
    setCopiedLink(true);
    toast.success("Client invite link copied to clipboard!");
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const copyTranscriptText = () => {
    if (transcriptLog.length === 0) {
      toast("Transcript is currently empty.", { icon: "ℹ️" });
      return;
    }
    const fullText = transcriptLog
      .map((t) => `[${t.timestamp}] ${t.speaker} (${t.role}): ${t.text}`)
      .join("\n\n");
    navigator.clipboard.writeText(fullText);
    setCopiedTranscript(true);
    toast.success("Meeting transcript copied to clipboard!");
    setTimeout(() => setCopiedTranscript(false), 2500);
  };

  const handleClientConfirm = () => {
    setClientConfirmed(true);
    broadcastMessage("CLIENT_CONFIRMED_SCOPE", { count: transcriptLog.length });
    toast.success("You confirmed the meeting discussion points!", {
      icon: "✅",
    });
  };

  const handleFinish = async () => {
    if (finishing) return;

    if (transcriptLog.length === 0) {
      const proceed = window.confirm(
        "No meeting dialogue or notes have been recorded yet. Do you want to conclude the meeting anyway?",
      );
      if (!proceed) return;
    }

    setFinishing(true);
    try {
      const meetingId = projectId || `meeting-${Date.now()}`;
      toast.loading("Extracting requirements via LangGraph 4-stage pipeline...", {
        id: "finish-toast",
      });

      broadcastMessage("MEETING_CONCLUDED", { meetingId });

      const transcriptText = transcriptLog
        .map((t) => `${t.speaker} (${t.role}): ${t.text}`)
        .join("\n\n");

      const resp = await api.post("/live-meeting/save-requirements", {
        meeting_id: meetingId,
        project_id: projectId || null,
        transcript: transcriptText,
        transcript_items: transcriptLog,
      });

      const savedCount = resp.data?.saved_count ?? 0;
      toast.success(
        `Extracted ${savedCount} requirements! Ready for Client Review.`,
        { id: "finish-toast" },
      );

      if (room) {
        await room.disconnect();
      }

      onFinishMeeting(meetingId, projectId);
    } catch (err) {
      console.error("Error finalizing meeting:", err);
      toast.error(
        "Failed to extract requirements: " +
          (err.response?.data?.detail || err.message),
        { id: "finish-toast" },
      );
      setFinishing(false);
    }
  };

  return {
    isProductOwner,
    transcriptLog,
    isListening,
    liveTranscript,
    manualInput,
    setManualInput,
    finishing,
    copiedLink,
    copiedTranscript,
    clientConfirmed,
    transcriptBottomRef,
    toggleListening,
    handleManualSubmit,
    removeTranscriptEntry,
    copyInviteLink,
    copyTranscriptText,
    handleClientConfirm,
    handleFinish,
  };
}
