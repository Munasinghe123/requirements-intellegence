import React, { useState } from "react";
import { UserRound } from "lucide-react";
import hero from "../../Images/hero.png";
import audio from "../../Images/audio.png";
import heroTextImage from "../../Images/hero-text-image.jpg";
import { useNavigate } from "react-router-dom";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { useSelector, useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { authApi } from "../../api/api";
import { loginSuccess } from "../../Redux/UserSlice";
import { decideRoute } from "../../components/DecideRoute";
import StarBackground from "../../components/StartBackGround";

function Hero() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [guestLoading, setGuestLoading] = useState(false);

  const isAuthenticated = useSelector((state) => state.user.isAuthenticated);
  const user = useSelector((state) => state.user.userInfo);

  const handleGuestLogin = async () => {
    if (guestLoading) return;
    try {
      setGuestLoading(true);
      const response = await authApi.post("/auth/guest");
      dispatch(loginSuccess(response.data));
      toast.success("Signed in as Guest!");
      navigate(decideRoute(response.data.user));
    } catch (error) {
      const message =
        error.response?.data?.detail ||
        error.response?.data?.error ||
        "Unable to start guest session";
      toast.error(message);
    } finally {
      setGuestLoading(false);
    }
  };

  return (
    <div className="hero relative h-screen w-full grid grid-cols-2 bg-transparent z-0 xl:pl-30 overflow-hidden rounded-b-4xl">
      <StarBackground />

      {/* Subtle top-left diagonal light beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-16 z-[1] h-[850px] w-[200px] origin-top-left -rotate-[38deg] bg-gradient-to-b from-cyan-300/20 via-cyan-300/10 to-transparent blur-[65px]"
      />

      <div className="relative z-10 h-full flex items-start justify-center flex-col space-y-10 ">
        <div className="space-y-10  mt-10">
          <div className="space-y-3">
            <h1
              className="text-white uppercase font-bold leading-tight space-y-2"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              <span className="block text-5xl xl:text-6xl whitespace-nowrap">
                Turn <span className="text-cyan-300">Meetings</span>
              </span>
              <span className="flex items-center gap-4 text-5xl xl:text-6xl whitespace-nowrap">
                <span>Into Clear</span>
                <span className="inline-flex h-11 w-36 xl:h-14 xl:w-48 items-center justify-center overflow-hidden rounded-full  bg-black px-2 shadow-[0_0_22px_rgba(34,211,238,0.3)]">
                  <img
                    src={heroTextImage}
                    alt="Voice to requirements"
                    className="h-full w-full object-contain"
                  />
                </span>
              </span>
              <span className="block text-6xl xl:text-7xl text-cyan-300">
                Requirements
              </span>
            </h1>

            <div className="bg-cyan-300/65 w-30 h-0.5 ml-1" />
          </div>

          <div className="space-y-7 mt-14">
            <p className="text-white max-w-md text-base leading-relaxed">
              Transform live meetings, audio recordings, and raw documents into
              structured, software requirements without
              weeks of manual analysis
            </p>

            <div className="flex items-center space-x-8 mt-4">
              {isAuthenticated ? (
                <button
                  onClick={() => navigate(decideRoute(user))}
                  className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-2.5 text-sm font-semibold uppercase tracking-wide text-black transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_24px_rgba(34,211,238,0.55)] active:scale-95 cursor-pointer"
                  style={{
                    background:
                      "linear-gradient(90deg, #FFFFFF 0%, #B8F6FF 20%, #2DDCFF 50%, #139DAF 80%)",
                  }}
                >
                  <UserRound size={17} strokeWidth={2.5} />
                  <span>Dashboard</span>
                </button>
              ) : (
                <button
                  onClick={handleGuestLogin}
                  disabled={guestLoading}
                  className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-2.5 text-sm font-semibold uppercase tracking-wide text-black transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_24px_rgba(34,211,238,0.55)] active:scale-95 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                  style={{
                    background:
                      "linear-gradient(90deg, #FFFFFF 0%, #B8F6FF 20%, #2DDCFF 50%, #139DAF 80%)",
                  }}
                >
                  <UserRound size={17} strokeWidth={2.5} />
                  <span>{guestLoading ? "Entering..." : "Try as Guest"}</span>
                </button>
              )}

                
              <div className="flex items-center space-x-3">
                <button className="play-btn">
                  <svg viewBox="0 0 448 512" width="16">
                    <path
                      d="M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z"
                      fill="currentColor"
                    />
                  </svg>
                </button>
                <span className="text-white"> Watch Demo</span>
              </div>
            </div>
          </div>
          <div className="absolute  bottom-4 flex items-center gap-6">
            <FaGithub className="text-2xl text-white/40 hover:text-cyan-400 hover:scale-125 transition-transform duration-300 ease-out  transition-colors cursor-pointer" />
            <FaLinkedin className="text-2xl text-white/40 hover:text-cyan-400 hover:scale-125 transition-transform duration-300 ease-out  transition-colors cursor-pointer" />
            <FaXTwitter className="text-2xl text-white/40 hover:text-cyan-400 hover:scale-125 transition-transform duration-300 ease-out  transition-colors cursor-pointer" />
          </div>
        </div>
      </div>

      <div className="h-[90%] absolute bottom-0 right-30 z-[1]">
        {/* Cyan glow */}
        <div
          className="absolute bottom-10 -right-10 translate-y-1/2 w-[500px]  h-[1000px]
          rounded-full bg-cyan-300/20 blur-[100px] pointer-events-none"
        />

        <img
          src={hero}
          className="relative z-10 -right-10 w-full h-full object-contain"
          alt="AI robot"
        />
      </div>

      {/* Floating Glassmorphism Marketing Stat Card (right-aligned with Header Login button) */}
      <div className="absolute bottom-4 right-6 lg:right-30 z-20 w-[310px] rounded-2xl border border-cyan-300/30 bg-white/[0.06] p-5 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_30px_rgba(34,211,238,0.15),inset_0_1px_0_rgba(255,255,255,0.2)]">
        {/* Subtle top specular rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/75 to-transparent"
        />

        <div className="grid grid-cols-[1fr_auto] items-center gap-4">
          {/* Left Column (Primary Stat) */}
          <div className="min-w-0">
            <span
              className="block text-5xl xl:text-6xl font-bold leading-none tracking-tight bg-gradient-to-r from-[#04151F] via-[#083344] to-[#0E7490] bg-clip-text text-transparent drop-shadow-[0_1px_1px_rgba(255,255,255,0.2)]"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              10x
            </span>
            <h3 className="mt-2.5 text-xs font-semibold uppercase tracking-wider text-white/90">
              Faster Spec Delivery
            </h3>
          </div>

          {/* Right Column (Compact Visual) */}
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-cyan-300/20 bg-black/30 p-1.5">
            <img
              src={audio}
              alt="Audio intelligence"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
