import React from "react";
import { RoomAudioRenderer, VideoConference } from "@livekit/components-react";
import { Radio } from "lucide-react";
import { Toaster } from "react-hot-toast";
import { useMeetingTranscript } from "../hooks/useMeetingTranscript";
import MeetingHeader from "./MeetingHeader";
import TranscriptPanel from "./TranscriptPanel";

export default function MeetingRoom({
  projectId,
  roomName,
  userRole,
  username,
  onFinishMeeting,
}) {
  const meeting = useMeetingTranscript({
    projectId,
    roomName,
    userRole,
    username,
    onFinishMeeting,
  });

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#060a12] text-slate-100 font-sans">
      <Toaster position="top-right" />

      {/* Left Column: Video Conference */}
      <div className="flex-1 flex flex-col h-full overflow-hidden border-r border-cyan-500/20">
        <MeetingHeader
          roomName={roomName}
          username={username}
          isProductOwner={meeting.isProductOwner}
          isListening={meeting.isListening}
          copiedLink={meeting.copiedLink}
          onCopyInviteLink={meeting.copyInviteLink}
          onToggleListening={meeting.toggleListening}
        />

        <div
          className="flex-1 relative bg-black/40 overflow-hidden"
          data-lk-theme="default"
        >
          <VideoConference />
          <RoomAudioRenderer />
        </div>

        {meeting.liveTranscript && (
          <div className="h-12 px-6 bg-slate-900/95 border-t border-cyan-500/30 flex items-center gap-3 text-xs text-cyan-200 shrink-0 backdrop-blur-md">
            <Radio className="w-4 h-4 text-cyan-400 animate-pulse shrink-0" />
            <span className="font-semibold text-cyan-400 shrink-0">
              Hearing:
            </span>
            <span className="italic truncate text-slate-200">
              "{meeting.liveTranscript}"
            </span>
          </div>
        )}
      </div>

      {/* Right Column: Live Transcript */}
      <TranscriptPanel
        username={username}
        isProductOwner={meeting.isProductOwner}
        isListening={meeting.isListening}
        transcriptLog={meeting.transcriptLog}
        liveTranscript={meeting.liveTranscript}
        manualInput={meeting.manualInput}
        setManualInput={meeting.setManualInput}
        finishing={meeting.finishing}
        copiedTranscript={meeting.copiedTranscript}
        clientConfirmed={meeting.clientConfirmed}
        transcriptBottomRef={meeting.transcriptBottomRef}
        onCopyTranscript={meeting.copyTranscriptText}
        onRemoveEntry={meeting.removeTranscriptEntry}
        onManualSubmit={meeting.handleManualSubmit}
        onFinish={meeting.handleFinish}
        onClientConfirm={meeting.handleClientConfirm}
      />
    </div>
  );
}
