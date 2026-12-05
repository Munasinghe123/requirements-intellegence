import React from "react";
import { Check, Mic, MicOff, Radio, Share2, User } from "lucide-react";

export default function MeetingHeader({
  roomName,
  username,
  isProductOwner,
  isListening,
  copiedLink,
  onCopyInviteLink,
  onToggleListening,
}) {
  return (
    <div className="h-16 px-6 bg-[#090e1a]/90 backdrop-blur-md border-b border-cyan-500/20 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 relative">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 absolute" />
          <h1
            className="text-lg font-bold tracking-wider text-white uppercase"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            REQ<span className="text-cyan-400">INTEL</span> // LIVE MEETING
          </h1>
        </div>

        <div className="h-4 w-[1px] bg-slate-700" />

        <div className="flex items-center gap-2 px-3 py-1 bg-slate-800/60 rounded-full border border-slate-700/60 text-xs">
          <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="text-slate-400">Room:</span>
          <span className="font-mono text-cyan-300 font-medium">{roomName}</span>
        </div>

        <span
          className={`text-xs px-2.5 py-0.5 rounded font-semibold uppercase tracking-wider flex items-center gap-1.5 ${
            isProductOwner
              ? "bg-purple-500/20 text-purple-300 border border-purple-500/40"
              : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
          }`}
        >
          <User className="w-3 h-3" />
          {isProductOwner
            ? `Product Owner (Host): ${username}`
            : `Client: ${username}`}
        </span>
      </div>

      <div className="flex items-center gap-3">
        {isProductOwner && (
          <button
            onClick={onCopyInviteLink}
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
          onClick={onToggleListening}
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
  );
}
