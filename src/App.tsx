import { useState } from "react";
import { Navigation } from "./components/Navigation";
import { HomePage } from "./components/HomePage";
import { DoctorsPage } from "./components/DoctorsPage";
import { BookingPage } from "./components/BookingPage";
import { PeriodTrackerPage } from "./components/PeriodTrackerPage";
import { AuthPage } from "./components/AuthPage";
import { ProfilePage } from "./components/ProfilePage";
import { ChatBot } from "./components/ChatBot";
import { AIHealthChatPage } from "./components/AIHealthChatPage";
import { HealthTipsPage } from "./components/HealthTipsPage";
import { SettingsPage } from "./components/SettingsPage";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | undefined>(undefined);

  const handleNavigate = (page: string, doctorId?: string) => {
    setCurrentPage(page);
    if (doctorId) {
      setSelectedDoctorId(doctorId);
    }
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage("home");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage("home");
  };

  return (
    <div className="min-h-screen bg-background">
      {currentPage !== "auth" && (
        <Navigation
          currentPage={currentPage}
          onNavigate={handleNavigate}
          isLoggedIn={isLoggedIn}
        />
      )}

      {currentPage === "home" && <HomePage onNavigate={handleNavigate} />}
      {currentPage === "doctors" && <DoctorsPage onNavigate={handleNavigate} />}
      {currentPage === "booking" && (
        <BookingPage onNavigate={handleNavigate} selectedDoctorId={selectedDoctorId} />
      )}
      {currentPage === "tracker" && <PeriodTrackerPage />}
      {currentPage === "ai-chat" && <AIHealthChatPage onNavigate={handleNavigate} />}
      {currentPage === "health-tips" && <HealthTipsPage />}
      {currentPage === "auth" && <AuthPage onLogin={handleLogin} />}
      {currentPage === "profile" && isLoggedIn && (
        <ProfilePage onNavigate={handleNavigate} onLogout={handleLogout} />
      )}
      {currentPage === "settings" && isLoggedIn && <SettingsPage />}

      {/* Floating ChatBot - Only show on main pages, not on auth or dedicated chat page */}
      {currentPage !== "auth" && currentPage !== "ai-chat" && (
        <ChatBot onNavigate={handleNavigate} isLoggedIn={isLoggedIn} />
      )}

      {/* Toast Notifications */}
      <Toaster position="top-center" richColors />
    </div>
  );
}
