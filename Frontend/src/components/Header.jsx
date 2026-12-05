import React, { useEffect, useRef, useState } from "react";
import Logo from "../Images/logo.png";
import { UserRound, LogOut, LogIn } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../Redux/UserSlice";
import NotificationBell from "./Notifications/NotificationBell";

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const lastScrollY = useRef(0);

  const dispatch = useDispatch();
  const location = useLocation();

  const isAuthenticated = useSelector((state) => state.user.isAuthenticated);
  const user = useSelector((state) => state.user.userInfo);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 10);

      if (currentY <= 80) {
        setVisible(true);
      } else if (currentY - lastScrollY.current > 6) {
        setVisible(false);
        setProfileOpen(false);
      } else if (lastScrollY.current - currentY > 6) {
        setVisible(true);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    setProfileOpen(false);
  };

  return (
    <div
      className={`fixed top-0 left-0 w-full
        flex items-center justify-between
        px-6 lg:px-30 z-30 py-2
        transition-all duration-300 ease-out
        ${visible ? "translate-y-0" : "-translate-y-full"}
        ${scrolled ? "bg-black/40 backdrop-blur-md border-b border-white/10" : "bg-transparent"}`}
    >
      {/* Logo */}
      <Link to="/">
        <img
          src={Logo}
          className="h-10 w-10 lg:h-10 lg:w-30 object-contain cursor-pointer"
          alt="logo"
        />
      </Link>

      {!isAuthenticated ? (
        /* ---------------- UNAUTHENTICATED ---------------- */
        <div className="flex items-center gap-6 lg:gap-14 py-2">
          <div className="hidden md:flex items-center gap-6 lg:gap-14">
            <span className="text-white hover:text-cyan-300 transition cursor-pointer">
              About
            </span>

            <span className="text-white hover:text-cyan-300 transition cursor-pointer">
              Contact
            </span>

            <span className="text-white hover:text-cyan-300 transition cursor-pointer">
              Features
            </span>

            <span className="text-white hover:text-cyan-300 transition cursor-pointer">
              Examples
            </span>
          </div>

          {location.pathname !== "/get-started" && (
            <Link
              to="/get-started"
              className="inline-flex items-center gap-2 rounded-full px-6 py-2 text-sm font-semibold uppercase tracking-wide text-black transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_20px_rgba(34,211,238,0.55)] active:scale-95 cursor-pointer"
              style={{
                background:
                  "linear-gradient(90deg, #FFFFFF 0%, #B8F6FF 20%, #2DDCFF 50%, #139DAF 80%)",
              }}
            >
              <LogIn size={16} strokeWidth={2.5} />
              <span>Login</span>
            </Link>
          )}
        </div>
      ) : (
        /* ---------------- AUTHENTICATED ---------------- */
        <div className="relative flex items-center gap-4">
          {/* User name */}
          <div className="flex gap-1.5">
            <span className="text-white font-medium"> Hi,</span>
            <span className="text-white font-medium">
              {user?.name || "User"} !
            </span>
          </div>

          {/* Notifications */}
          <NotificationBell />

          {/* Profile button */}
         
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
              hover:border-cyan-200
              hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]"
            >
              <UserRound size={18} />
            </button>
         

          {/* Profile dropdown */}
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
  );
}

export default Header;
