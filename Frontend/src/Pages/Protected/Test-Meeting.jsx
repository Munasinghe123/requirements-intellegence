import React, { useEffect, useState, useRef, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  LiveKitRoom,
  VideoConference,
  RoomAudioRenderer,
  useRoomContext,
  useLocalParticipant,
} from "@livekit/components-react";
import { RoomEvent } from "livekit-client";
import "@livekit/components-styles";
import { useSelector } from "react-redux";
import api, { coreApi, notificationApi } from "../../api/api";
import toast, { Toaster } from "react-hot-toast";
import {
  Sparkles,
  Zap,
  Radio,
  Share2,
  Copy,
  Check,
  LogOut,
  ArrowRight,
  Shield,
  Layers,
  Cpu,
  Mic,
  MicOff,
  Trash2,
  AlertCircle,
  FileCheck2,
  User,
  Users,
  Video,
  CheckCircle2,
  Smile,
} from "lucide-react";

// ── Inner Meeting Room with Live AI Extraction & Data Sync ───────────────────
function MeetingRoomInner({
  connection,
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
  const [isListening, setIsListening] = useState(false);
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

  // Auto-scroll transcript container on new entry
  useEffect(() => {
    transcriptBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [transcriptLog, liveTranscript]);

  // 1. Send data packet over LiveKit Data Channel
  const broadcastMessage = useCallback(
    (type, data) => {
      if (!room || !room.localParticipant) return;
      try {
        const payload = new TextEncoder().encode(
          JSON.stringify({ type, data, sender: username, role: userRole })
        );
        room.localParticipant.publishData(payload, { reliable: true });
      } catch (err) {
        console.warn("[LiveKit DataChannel] Broadcast error:", err);
      }
    },
    [room, username, userRole]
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
          toast.success(`${msg.sender || "Client"} confirmed the discussion points!`, {
            icon: "🎉",
            duration: 5000,
          });
        } else if (msg.type === "MEETING_CONCLUDED") {
          toast.success("Product Owner concluded the meeting! Opening requirements review...", {
            icon: "📋",
            duration: 3500,
          });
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

  // 3. Append utterance to continuous transcript and broadcast to room
  const addTranscriptEntry = useCallback(
    (text, speakerName, role) => {
      const clean = (text || "").trim();
      if (!clean) return;
      if (clean === lastLoggedText.current) return;
      lastLoggedText.current = clean;

      const newEntry = {
        id: `utt-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        speaker: speakerName || username || (isProductOwner ? "Product Owner" : "Client"),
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
    [username, isProductOwner, broadcastMessage]
  );

  // 4. Web Speech API (Real-Time In-Browser Voice Recognition)
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.warn("Web Speech API not supported in this browser.");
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
            isProductOwner ? "Product Owner" : "Client"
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
        } catch (_) {}
      }
    };

    recognitionRef.current = recognition;

    return () => {
      try {
        recognition.stop();
      } catch (_) {}
    };
  }, [isListening, addTranscriptEntry, username, isProductOwner]);

  // Sync AI Speech Listener with the actual microphone toggle
  useEffect(() => {
    if (isMicrophoneEnabled) {
      setIsListening(true);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (_) {}
      }
    } else {
      setIsListening(false);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (_) {}
      }
    }
  }, [isMicrophoneEnabled]);

  // Toggle listening
  const toggleListening = async () => {
    if (room && room.localParticipant) {
      const willEnable = !isMicrophoneEnabled;
      try {
        await room.localParticipant.setMicrophoneEnabled(willEnable);
        setIsListening(willEnable);
        toast(willEnable ? "Microphone Unmuted" : "Microphone Muted", {
          icon: willEnable ? "🎙️" : "🔇",
        });
      } catch (err) {
        console.warn("Could not toggle microphone:", err);
        toast.error("Please grant microphone permissions in your browser.");
      }
    } else {
      setIsListening((prev) => !prev);
    }
  };

  // 5. Manual Note / Utterance submission
  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!manualInput.trim()) return;
    addTranscriptEntry(
      manualInput,
      username,
      isProductOwner ? "Product Owner" : "Client"
    );
    setManualInput("");
  };

  // 6. Copy Client Invite Link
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

  // 7. Copy Transcript to Clipboard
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

  // 8. Client Confirm Scope
  const handleClientConfirm = () => {
    setClientConfirmed(true);
    broadcastMessage("CLIENT_CONFIRMED_SCOPE", { count: transcriptLog.length });
    toast.success("You confirmed the meeting discussion points!", { icon: "✅" });
  };

  // 9. Product Owner Finish Meeting & Extract Requirements with LangGraph
  const handleFinish = async () => {
    if (finishing) return;

    if (transcriptLog.length === 0) {
      const proceed = window.confirm(
        "No meeting dialogue or notes have been recorded yet. Do you want to conclude the meeting anyway?"
      );
      if (!proceed) return;
    }

    setFinishing(true);
    try {
      const meetingId = projectId ? projectId : `meeting-${Date.now()}`;
      toast.loading("Extracting requirements via LangGraph 4-stage pipeline...", {
        id: "finish-toast",
      });

      broadcastMessage("MEETING_CONCLUDED", { meetingId });

      // Format clean dialogue transcript: Speaker (Role): Text
      const transcriptText = transcriptLog
        .map((t) => `${t.speaker} (${t.role}): ${t.text}`)
        .join("\n\n");

      const resp = await api.post(
        "/live-meeting/save-requirements",
        {
          meeting_id: meetingId,
          project_id: projectId || null,
          transcript: transcriptText,
          transcript_items: transcriptLog,
        }
      );

      const savedCount = resp.data?.saved_count ?? 0;
      toast.success(
        `Extracted ${savedCount} requirements! Ready for Client Review.`,
        {
          id: "finish-toast",
        }
      );

      if (room) {
        await room.disconnect();
      }

      onFinishMeeting(meetingId, projectId, resp.data);
    } catch (err) {
      console.error("Error finalizing meeting:", err);
      toast.error(
        "Failed to extract requirements: " +
          (err.response?.data?.detail || err.message),
        {
          id: "finish-toast",
        }
      );
      setFinishing(false);
    }
  };


  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#060a12] text-slate-100 font-sans">
      <Toaster position="top-right" />

      {/* ── LEFT COLUMN: VIDEO CONFERENCE AREA (65-70%) ───────────────────── */}
      <div className="flex-1 flex flex-col h-full overflow-hidden border-r border-cyan-500/20">
        {/* Top Header Bar */}
        <div className="h-16 px-6 bg-[#090e1a]/90 backdrop-blur-md border-b border-cyan-500/20 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 absolute" />
              <h1
                className="text-lg font-bold tracking-wider text-white uppercase"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                SYS<span className="text-cyan-400">DESIGN</span> // LIVE MEETING
              </h1>
            </div>

            <div className="h-4 w-[1px] bg-slate-700" />

            <div className="flex items-center gap-2 px-3 py-1 bg-slate-800/60 rounded-full border border-slate-700/60 text-xs">
              <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span className="text-slate-400">Room:</span>
              <span className="font-mono text-cyan-300 font-medium">
                {roomName}
              </span>
            </div>

            <span
              className={`text-xs px-2.5 py-0.5 rounded font-semibold uppercase tracking-wider flex items-center gap-1.5 ${
                isProductOwner
                  ? "bg-purple-500/20 text-purple-300 border border-purple-500/40"
                  : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
              }`}
            >
              <User className="w-3 h-3" />
              {isProductOwner ? `Product Owner (Host): ${username}` : `Client: ${username}`}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {isProductOwner && (
              <button
                onClick={copyInviteLink}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 border border-slate-700 hover:border-cyan-400/50 transition cursor-pointer"
              >
                {copiedLink ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Share2 className="w-3.5 h-3.5 text-cyan-400" />
                )}
                <span>{copiedLink ? "Link Copied!" : "Invite Client Link"}</span>
              </button>
            )}

            <button
              onClick={toggleListening}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs border transition cursor-pointer ${
                isListening
                  ? "bg-cyan-500/10 text-cyan-300 border-cyan-500/40 hover:bg-cyan-500/20"
                  : "bg-rose-500/10 text-rose-300 border-rose-500/40 hover:bg-rose-500/20"
              }`}
              title="Toggle AI Speech Listener"
            >
              {isListening ? (
                <>
                  <Mic className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                  <span>AI Listener Active</span>
                </>
              ) : (
                <>
                  <MicOff className="w-3.5 h-3.5 text-rose-400" />
                  <span>AI Listener Muted</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* LiveKit Video Grid */}
        <div className="flex-1 relative bg-black/40 overflow-hidden" data-lk-theme="default">
          <VideoConference />
          <RoomAudioRenderer />
        </div>

        {/* Live Subtitle / Spoken Utterance Ticker */}
        {liveTranscript && (
          <div className="h-12 px-6 bg-slate-900/95 border-t border-cyan-500/30 flex items-center gap-3 text-xs text-cyan-200 shrink-0 backdrop-blur-md">
            <Radio className="w-4 h-4 text-cyan-400 animate-pulse shrink-0" />
            <span className="font-semibold text-cyan-400 shrink-0">Hearing:</span>
            <span className="italic truncate text-slate-200">
              "{liveTranscript}"
            </span>
          </div>
        )}
      </div>

      {/* ── RIGHT COLUMN: LIVE CONVERSATION TRANSCRIPT (30-35%) ──────── */}
      <div className="w-[430px] flex flex-col h-full bg-[#080d19] border-l border-cyan-500/20 shadow-2xl shrink-0">
        {/* Stream Header */}
        <div className="p-4 border-b border-cyan-500/20 bg-[#0c1322]">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-cyan-500/10 border border-cyan-500/30">
                <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white tracking-wide flex items-center gap-2">
                  Live Meeting Transcript
                  {isListening && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                  )}
                </h2>
                <p className="text-[11px] text-slate-400">
                  Continuous dialogue recording for AI extraction
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={copyTranscriptText}
                className="p-1.5 rounded bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-cyan-300 border border-slate-700 transition cursor-pointer text-xs flex items-center gap-1"
                title="Copy full transcript"
              >
                {copiedTranscript ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span className="text-[10px]">Copy</span>
              </button>
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-mono text-xs">
                {transcriptLog.length} Turns
              </span>
            </div>
          </div>
        </div>

        {/* Transcript Dialogue Feed */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
          {transcriptLog.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500 space-y-3">
              <div className="w-14 h-14 rounded-full bg-slate-800/60 border border-slate-700/60 flex items-center justify-center relative">
                <Mic className="w-6 h-6 text-cyan-400 animate-pulse" />
                <span className="w-full h-full rounded-full border border-cyan-500/30 animate-ping absolute" />
              </div>
              <p className="text-xs font-semibold text-slate-300">
                Listening to Conversation...
              </p>
              <p className="text-[11px] text-slate-400 max-w-[280px] leading-relaxed">
                Speak or type notes below.
              </p>
             
            </div>
          ) : (
            transcriptLog.map((entry) => {
              const isPO =
                entry.role?.toLowerCase().includes("owner") ||
                entry.role?.toLowerCase().includes("po") ||
                entry.role === "ba" ||
                entry.speaker?.toLowerCase().includes("product owner");
              return (
                <div
                  key={entry.id}
                  className="group relative bg-[#0d1527]/90 border border-slate-700/70 hover:border-cyan-400/40 rounded-xl p-3 shadow-md transition-all duration-150 backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded tracking-wide uppercase flex items-center gap-1 ${
                          isPO
                            ? "bg-purple-500/20 text-purple-300 border border-purple-500/40"
                            : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                        }`}
                      >
                        {isPO ? <User className="w-2.5 h-2.5" /> : <Users className="w-2.5 h-2.5" />}
                        {entry.speaker}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        ({entry.role})
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <span className="text-[10px] text-slate-500 font-mono">
                        {entry.timestamp}
                      </span>
                      {isProductOwner && (
                        <button
                          onClick={() =>
                            setTranscriptLog((prev) =>
                              prev.filter((x) => x.id !== entry.id)
                            )
                          }
                          className="opacity-0 group-hover:opacity-100 p-1 hover:text-rose-400 text-slate-500 transition cursor-pointer"
                          title="Remove statement"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-slate-200 leading-relaxed pl-1">
                    {entry.text}
                  </p>
                </div>
              );
            })
          )}

          {/* Interim speech recognition preview */}
          {liveTranscript && (
            <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/40 text-xs text-cyan-200 animate-pulse flex items-start gap-2">
              <Mic className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-semibold text-cyan-400 uppercase tracking-wider block">
                  {username} (Speaking...)
                </span>
                <p className="text-xs italic text-slate-200">{liveTranscript}...</p>
              </div>
            </div>
          )}

          <div ref={transcriptBottomRef} />
        </div>

        {/* Manual Dictate / Type Box */}
        <form
          onSubmit={handleManualSubmit}
          className="p-3 border-t border-cyan-500/20 bg-[#0a101f]"
        >
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={manualInput}
              onChange={(e) => setManualInput(e.target.value)}
              placeholder="Dictate or type meeting dialogue/note..."
              className="flex-1 bg-slate-900/90 border border-slate-700/80 focus:border-cyan-400 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 outline-none transition"
            />
            <button
              type="submit"
              disabled={!manualInput.trim()}
              className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-xs font-semibold text-white transition flex items-center gap-1 cursor-pointer shrink-0"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>
        </form>

        {/* Role-Specific Action Footer */}
        <div className="p-4 border-t border-cyan-500/20 bg-[#080d19]">
          {isProductOwner ? (
            <button
              onClick={handleFinish}
              disabled={finishing}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition cursor-pointer disabled:opacity-50"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              {finishing ? (
                <>
                  <Cpu className="w-4 h-4 animate-spin text-white" />
                  <span>Extracting with LangGraph...</span>
                </>
              ) : (
                <>
                  <FileCheck2 className="w-4 h-4" />
                  <span>Finish Meeting & Review Requirements ({transcriptLog.length})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          ) : (
            <div className="flex flex-col gap-2">
              <button
                onClick={handleClientConfirm}
                disabled={clientConfirmed || transcriptLog.length === 0}
                className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer ${
                  clientConfirmed
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                    : "bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/20"
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{clientConfirmed ? "Discussion Points Confirmed" : "Confirm Discussion Points"}</span>
              </button>
              <p className="text-[10px] text-slate-500 text-center">
                When the Product Owner finishes, you will receive a notification to review and approve the extracted requirements.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Root TestMeeting Component (Pre-Join Lobby & LiveKit Room) ─────────────────
export default function TestMeeting() {
  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const projectId = location.state?.projectId || queryParams.get("projectId") || "";
  const roomParam = queryParams.get("room") || (projectId ? `proj-${projectId.slice(0, 8)}` : "sysdesign-room");
  const currentUser = useSelector((state) => state.user.userInfo);
  const roleQuery = queryParams.get("role") || location.state?.role;
  const roleParam =
    roleQuery === "PRODUCT_OWNER" || roleQuery === "ba"
      ? "PRODUCT_OWNER"
      : roleQuery === "client" || roleQuery === "CLIENT"
      ? "client"
      : currentUser?.role === "PRODUCT_OWNER"
      ? "PRODUCT_OWNER"
      : currentUser?.role === "CLIENT"
      ? "client"
      : "PRODUCT_OWNER";

  const defaultUser =
    queryParams.get("username") ||
    location.state?.username ||
    (currentUser?.name ? currentUser.name : null) ||
    (roleParam === "PRODUCT_OWNER" ? "Product Owner" : "Client Partner");

  // State
  const [joined, setJoined] = useState(false);
  const [nameInput, setNameInput] = useState(defaultUser);
  const [connection, setConnection] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Sync display name if currentUser loads after initial render
  useEffect(() => {
    if (currentUser?.name && (!nameInput || nameInput === "Client Partner" || nameInput === "Product Owner")) {
      setNameInput(currentUser.name);
    }
  }, [currentUser]);

  // Connect to room when user enters lobby
  const handleJoinLobby = async (e) => {
    e?.preventDefault();
    if (!nameInput.trim()) return;

    setLoading(true);
    setError(null);
    try {
      // 1. If Product Owner is entering with a project, notify the assigned client immediately
      if ((roleParam === "PRODUCT_OWNER" || roleParam === "ba") && projectId) {
        try {
          await notificationApi.post(`/notifications/project/${projectId}/meeting-ready`, {
            ba_name: nameInput.trim(),
            po_name: nameInput.trim(),
            room_name: roomParam,
          });
        } catch (notifErr) {
          console.warn("Could not send meeting-ready notification:", notifErr);
        }
      }

      // 2. Obtain secure LiveKit participant access token
      const resp = await coreApi.get("/test/livekit-token", {
        params: {
          room: roomParam,
          username: nameInput.trim(),
          role: roleParam,
          ...(projectId ? { project_id: projectId } : {}),
        },
      });

      setConnection(resp.data);
      setJoined(true);
    } catch (err) {
      console.error("LiveKit token error:", err);
      setError(err.response?.data?.detail || err.message || "Failed to join room.");
    } finally {
      setLoading(false);
    }
  };

  // Support seamless 1-click auto-join when arriving with autoJoin=true
  useEffect(() => {
    if (
      queryParams.get("autoJoin") === "true" &&
      !joined &&
      !loading &&
      !connection &&
      nameInput.trim()
    ) {
      handleJoinLobby();
    }
  }, [joined, loading, connection, nameInput]);

  const handleFinishMeeting = (meetingId, projId, savedReqs) => {
    const targetProject = projId || projectId;
    if (targetProject) {
      navigate(`/project-dashboard/${targetProject}`, {
        state: {
          meetingId: meetingId,
          openRequirements: true,
        },
      });
    } else {
      navigate(`/project-dashboard`);
    }
  };

  // ── Pre-Join Lobby View ────────────────────────────────────────────────────
  if (!joined) {
    return (
      <div className="min-h-screen w-screen bg-[#060a12] flex items-center justify-center p-6 text-slate-100">
        <Toaster position="top-right" />
        <div className="w-full max-w-md bg-[#0b1222]/90 border border-cyan-500/30 rounded-2xl p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600" />

          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Users className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h1
                className="text-lg font-bold text-white tracking-wider uppercase"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                SYS<span className="text-cyan-400">DESIGN</span> // MEETING
              </h1>
              <p className="text-xs text-slate-400">
                AI-Powered Requirements Elicitation
              </p>
            </div>
          </div>

          <form onSubmit={handleJoinLobby} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                Your Display Name
              </label>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="e.g. Mr. Pereira, John Doe"
                className="w-full bg-slate-900 border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition"
                required
              />
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs space-y-2">
              <div className="flex justify-between items-center text-slate-400">
                <span>Room Name:</span>
                <span className="font-mono text-cyan-300 font-semibold">{roomParam}</span>
              </div>
              <div className="flex justify-between items-center text-slate-400">
                <span>Assigned Role:</span>
                <span
                  className={`font-semibold uppercase px-2 py-0.5 rounded text-[10px] ${
                    roleParam === "PRODUCT_OWNER" || roleParam === "ba"
                      ? "bg-purple-500/20 text-purple-300 border border-purple-500/40"
                      : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                  }`}
                >
                  {roleParam === "PRODUCT_OWNER" || roleParam === "ba" ? "Product Owner (Host)" : "Client Partner"}
                </span>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !nameInput.trim()}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/25 transition cursor-pointer disabled:opacity-50 mt-4"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              {loading ? (
                <>
                  <Cpu className="w-4 h-4 animate-spin text-white" />
                  <span>Entering Session...</span>
                </>
              ) : (
                <>
                  <Video className="w-4 h-4" />
                  <span>Enter Live Meeting</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ── Connected LiveKit Room View ────────────────────────────────────────────
  return (
    <LiveKitRoom
      token={connection.token}
      serverUrl={connection.server_url}
      connect={true}
      audio={false}
      video={false}
      data-lk-theme="default"
      style={{ height: "100vh", width: "100vw" }}
    >
      <MeetingRoomInner
        connection={connection}
        projectId={projectId}
        roomName={roomParam}
        userRole={roleParam}
        username={nameInput}
        onFinishMeeting={handleFinishMeeting}
      />
    </LiveKitRoom>
  );
}