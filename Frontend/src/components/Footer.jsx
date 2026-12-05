import React from "react";
import Logo from "../Images/logo.png";
import StarBackground from "./StartBackGround";

import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="relative w-full overflow-hidden text-gray-400 border-t rounded-t-4xl border-white/30">
      <StarBackground starCount={2500} shootingStars={2} />

      {/* Main footer */}
      <div className="relative z-10 w-full px-20 lg:px-30 py-10 flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-32 h-32  rounded-2xl flex items-center justify-center ">
            <img src={Logo} className="h-32 w-32 object-contain rounded-2xl" />
          </div>
        
        </Link>

        {/* Links */}
        <div className="flex items-center gap-8 text-sm">
          <span className="text-white/80 hover:text-white transition cursor-pointer">
            About
          </span>

          <span className="text-white/80 hover:text-white transition cursor-pointer">
            Contact
          </span>

          <span className="text-white/80 hover:text-white transition cursor-pointer">
            Features
          </span>

          <span className="text-white/80 hover:text-white transition cursor-pointer">
            Examples
          </span>

          <span className="text-white/80 hover:text-white transition cursor-pointer">
            Pricing
          </span>
        </div>
      </div>

      {/* Bottom */}
      <div className="relative z-10 border-t border-white/10 py-4 text-center text-xs text-white">
        © 2026 ReqIntel. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
