import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Home from "./Pages/Open/LandingPage/Home";
import UploadAudio from "./Pages/Protected/UploadAudio";
import Header from "./components/Header";
import RequirementReview from "./Pages/Protected/Dashboard/RequirementReview";
import SignUp from "./Pages/Open/SignUp";
import CaseStudies from "./Pages/Open/CaseStudies/CaseStudies";
import About from "./Pages/Open/About/About";
import SelectMode from "./Pages/Protected/Select-Mode";
import TestMeeting from "./Pages/Protected/Test-Meeting";
import ProjectDashboard from "./Pages/Protected/Dashboard/Project-Dashboard";
import UserPage from "./Pages/Protected/User/User-Page";
import Footer from "./components/Footer";

import { NotificationProvider } from "./context/NotificationContext";
import NotificationToast from "./components/Notifications/NotificationToast";
import { Toaster } from "react-hot-toast";

function AppLayout() {
  const location = useLocation();

  // Pages where we suppress the shared shell (Header / StarBackground / Footer)
  const isMeetingUI        = location.pathname === "/test-meeting";
  const isUserDashboard    = location.pathname === "/user-dashboard";
  const isSignUp = location.pathname === "/signup" || location.pathname === "/get-started";
  const isProjectDashboard = location.pathname.startsWith("/project-dashboard");
  const isHomePage         = location.pathname === "/";
  const showFooter         = !isMeetingUI && !isUserDashboard && !isProjectDashboard && !isSignUp  ;


  return (
    <>
      <Toaster
        position="top-right"
        containerStyle={{ zIndex: 999999 }}
        toastOptions={{
          style: {
            background: "#0B0F1E",
            color: "#ffffff",
            border: "1px solid rgba(34, 211, 238, 0.3)",
            boxShadow: "0 0 25px rgba(0, 0, 0, 0.8)",
            fontSize: "13px",
            borderRadius: "12px",
          },
        }}
      />
      <NotificationToast />
      {!isMeetingUI && !isProjectDashboard && !isSignUp && <Header />}

      <div className={`relative z-10 ${isHomePage ? "" : "bg-[#05050f]"}`}>
        <Routes>
          <Route path="/"             element={<Home />} />
          <Route path="/upload-audio" element={<UploadAudio />} />
          <Route path="/signup"  element={<SignUp />} />
          <Route path="/get-started" element={<SignUp />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/about" element={<About />} />
          <Route path="/select-mode"  element={<SelectMode />} />
          <Route path="/test-meeting" element={<TestMeeting />} />

          <Route path="/user"                         element={<UserPage />} />
          <Route path="/project-dashboard"            element={<ProjectDashboard />} />
          <Route path="/project-dashboard/:projectId" element={<ProjectDashboard />} />

          <Route
            path="/requirements-review/:meetingId"
            element={<RequirementReview />}
          />
          <Route
            path="/project/:projectId/upload"
            element={<UploadAudio />}
          />
          <Route
            path="/project/:projectId/requirements-review/:meetingId"
            element={<RequirementReview />}
          />
        </Routes>
      </div>

      {showFooter && (
        <div className="sticky bottom-0 z-0">
          <Footer />
        </div>
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <NotificationProvider>
        <AppLayout />
      </NotificationProvider>
    </BrowserRouter>
  );
}

export default App;
