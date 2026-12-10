import React, { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LiveKitRoom } from "@livekit/components-react";
import "@livekit/components-styles";
import { useSelector } from "react-redux";
import { coreApi, notificationApi } from "../../api/api";
import MeetingLobby from "../../features/live-meeting/components/MeetingLobby";
import MeetingRoom from "../../features/live-meeting/components/MeetingRoom";

export default function TestMeeting() {
  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const projectId =
    location.state?.projectId || queryParams.get("projectId") || "";
  const roomParam =
    queryParams.get("room") ||
    (projectId ? `proj-${projectId.slice(0, 8)}` : "reqintel-room");
  const autoJoin = queryParams.get("autoJoin") === "true";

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
    currentUser?.name ||
    (roleParam === "PRODUCT_OWNER" ? "Product Owner" : "Client Partner");

  const [joined, setJoined] = useState(false);
  const [customName, setCustomName] = useState(null);
  const [connection, setConnection] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const autoJoinAttempted = useRef(false);

  const nameInput = customName ?? defaultUser;

  const handleJoinLobby = useCallback(
    async (e) => {
      e?.preventDefault();
      const trimmedName = nameInput.trim();
      if (!trimmedName) return;

      setLoading(true);
      setError(null);
      try {
        if ((roleParam === "PRODUCT_OWNER" || roleParam === "ba") && projectId) {
          try {
            await notificationApi.post(
              `/notifications/project/${projectId}/meeting-ready`,
              {
                ba_name: trimmedName,
                po_name: trimmedName,
                room_name: roomParam,
              },
            );
          } catch (notifErr) {
            console.warn("Could not send meeting-ready notification:", notifErr);
          }
        }

        const resp = await coreApi.get("/test/livekit-token", {
          params: {
            room: roomParam,
            username: trimmedName,
            role: roleParam,
            ...(projectId ? { project_id: projectId } : {}),
          },
        });

        setConnection(resp.data);
        setJoined(true);
      } catch (err) {
        console.error("LiveKit token error:", err);
        setError(
          err.response?.data?.detail || err.message || "Failed to join room.",
        );
      } finally {
        setLoading(false);
      }
    },
    [nameInput, roleParam, projectId, roomParam],
  );

  useEffect(() => {
    if (
      autoJoin &&
      !autoJoinAttempted.current &&
      !joined &&
      !loading &&
      !connection &&
      nameInput.trim()
    ) {
      autoJoinAttempted.current = true;
      handleJoinLobby();
    }
  }, [autoJoin, joined, loading, connection, nameInput, handleJoinLobby]);

  const handleFinishMeeting = (meetingId, projId) => {
    const targetProject = projId || projectId;
    if (targetProject) {
      navigate(`/project-dashboard/${targetProject}`, {
        state: {
          meetingId,
          openRequirements: true,
        },
      });
    } else {
      navigate("/project-dashboard");
    }
  };

  if (!joined) {
    return (
      <MeetingLobby
        nameInput={nameInput}
        onNameChange={setCustomName}
        roomName={roomParam}
        roleParam={roleParam}
        error={error}
        loading={loading}
        onSubmit={handleJoinLobby}
      />
    );
  }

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
      <MeetingRoom
        projectId={projectId}
        roomName={roomParam}
        userRole={roleParam}
        username={nameInput}
        onFinishMeeting={handleFinishMeeting}
      />
    </LiveKitRoom>
  );
}
