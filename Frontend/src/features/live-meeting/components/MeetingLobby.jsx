import React from "react";
import { AlertCircle, ArrowRight, Cpu, Users, Video } from "lucide-react";
import { Toaster } from "react-hot-toast";

export default function MeetingLobby({
  nameInput,
  onNameChange,
  roomName,
  roleParam,
  error,
  loading,
  onSubmit,
}) {
  const isHost = roleParam === "PRODUCT_OWNER" || roleParam === "ba";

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
              REQ<span className="text-cyan-400">INTEL</span> // MEETING
            </h1>
            <p className="text-xs text-slate-400">
              AI-Powered Requirements Elicitation
            </p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
              Your Display Name
            </label>
            <input
              type="text"
              value={nameInput}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder="e.g. Mr. Pereira, John Doe"
              className="w-full bg-slate-900 border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition"
              required
            />
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs space-y-2">
            <div className="flex justify-between items-center text-slate-400">
              <span>Room Name:</span>
              <span className="font-mono text-cyan-300 font-semibold">
                {roomName}
              </span>
            </div>
            <div className="flex justify-between items-center text-slate-400">
              <span>Assigned Role:</span>
              <span
                className={`font-semibold uppercase px-2 py-0.5 rounded text-[10px] ${
                  isHost
                    ? "bg-purple-500/20 text-purple-300 border border-purple-500/40"
                    : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                }`}
              >
                {isHost ? "Product Owner (Host)" : "Client Partner"}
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
