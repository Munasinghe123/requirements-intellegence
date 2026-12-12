import React, { useCallback, useEffect, useRef, useState } from "react";
import Logo from "../Images/logo.png";
import { UserRound, LogOut, LogIn, Mail } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../Redux/UserSlice";
import NotificationBell from "./Notifications/NotificationBell";

const NAV_LINKS = [
  { label: "Case Studies", to: "/case-studies" },
  { label: "Resources", to: "/resources" },
  { label: "About", to: "/about" },
];

function Header() {
  const [showPill, setShowPill] = useState(false);
  const [visible, setVisible] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const lastScrollY = useRef(0);
  const hideTimerRef = useRef(null);
  const isHoveredRef = useRef(false);
  const profileOpenRef = useRef(false);

  const dispatch = useDispatch();
  const location = useLocation();

  const isAuthenticated = useSelector((state) => state.user.isAuthenticated);
  const user = useSelector((state) => state.user.userInfo);

  useEffect(() => {
    profileOpenRef.current = profileOpen;
  }, [profileOpen]);

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const scheduleAutoHide = useCallback(() => {
    clearHideTimer();
    hideTimerRef.current = setTimeout(() => {
      if (
        window.scrollY > 80 &&
        !isHoveredRef.current &&
        !profileOpenRef.current
      ) {
        setVisible(false);
      }
    }, 2500);
  }, [clearHideTimer]);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      if (currentY <= 80) {
        clearHideTimer();
        setVisible(true);
        setShowPill(false);
      } else if (currentY - lastScrollY.current > 6) {
        clearHideTimer();
        setVisible(false);
        setProfileOpen(false);
      } else if (lastScrollY.current - currentY > 6) {
        setVisible(true);
        setShowPill(true);
        scheduleAutoHide();
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearHideTimer();
    };
  }, [clearHideTimer, scheduleAutoHide]);

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
    clearHideTimer();
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    if (window.scrollY > 80 && !profileOpenRef.current) {
      scheduleAutoHide();
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    setProfileOpen(false);
  };

  return (
    <header
      className={`fixed top-4 left-0 w-full z-30 flex justify-center px-6 lg:px-30 pointer-events-none
        transition-all duration-300 ease-out
        ${visible ? "translate-y-0 opacity-100" : "-translate-y-[calc(100%+1.5rem)] opacity-0"}`}
    >
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`pointer-events-auto w-full flex items-center justify-between rounded-full py-2
          transition-all duration-300
          ${
            showPill
              ? "px-5 sm:px-7 bg-white/10 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_12px_40px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.28)]"
              : "px-0 bg-transparent"
          }`}
      >
        <div className="flex items-center gap-8 lg:gap-12">
          <Link to="/" className="shrink-0">
            <img
              src={Logo}
              className="h-9 w-auto lg:h-8 object-contain cursor-pointer"
              alt="logo"
            />
          </Link>

          {!isAuthenticated && (
            <nav className="hidden md:flex items-center gap-7 lg:gap-9 text-sm font-medium">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className={({ isActive }) =>
                    `relative py-1 transition-colors duration-200 ${
                      isActive
                        ? "text-cyan-300"
                        : "text-white/85 hover:text-cyan-300"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-px bg-cyan-300"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          )}
        </div>

        {!isAuthenticated ? (
          /* ---------------- UNAUTHENTICATED ---------------- */
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
             {/* {location.pathname !== "/signup" && ( */}
              <Link
                to="/get-started"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs sm:text-sm font-semibold text-black transition-all duration-300 hover:brightness-110 active:scale-95 cursor-pointer shrink-0"
                style={{
                  background:
                    "linear-gradient(90deg, #FFFFFF 0%, #B8F6FF 20%, #2DDCFF 50%, #139DAF 80%)",
                }}
              >
                <LogIn size={15} strokeWidth={2.5} />
                <span>Sign Up</span>
              </Link>
            {/* )} */}

            <NavLink
              to="/contact"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className={({ isActive }) =>
                `inline-flex items-center justify-center gap-2 rounded-full px-4 sm:px-5 py-[7px] text-xs sm:text-sm font-semibold border backdrop-blur-md transition-all duration-300 active:scale-95 cursor-pointer shrink-0 ${
                  isActive
                    ? "border-cyan-300/80 bg-cyan-400/15 text-cyan-200"
                    : "border-white/25 bg-white/5 text-white/90 hover:border-cyan-300/70 hover:bg-cyan-400/10 hover:text-cyan-200"
                }`
              }
            >
              <Mail size={15} strokeWidth={2.2} />
              <span>Contact</span>
            </NavLink>
          
          </div>
        ) : (
          /* ---------------- AUTHENTICATED ---------------- */
          <div className="relative flex items-center gap-4">
            <div className="flex gap-1.5">
              <span className="text-white font-medium"> Hi,</span>
              <span className="text-white font-medium">
                {user?.name || "User"} !
              </span>
            </div>

            <NotificationBell />

            <button
              onClick={() => setProfileOpen((prev) => !prev)}
              className="flex items-center justify-center
              h-10 w-10
              rounded-full
              border border-cyan-400/60
              bg-white/5 backdrop-blur-md
              text-white
              cursor-pointer
              transition-all duration-300
              hover:border-cyan-200"
            >
              <UserRound size={18} />
            </button>

            {profileOpen && (
              <div
                className="absolute right-0 top-14
                  w-44
                  rounded-xl
                  border border-white/10
                  bg-black/80
                  backdrop-blur-xl
                  p-2
                  shadow-xl"
              >
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3
                    rounded-lg
                    px-3 py-2
                    text-sm text-white
                    transition
                    hover:bg-white/10
                    hover:text-red-400
                    cursor-pointer"
                >
                  <LogOut size={16} />

                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
