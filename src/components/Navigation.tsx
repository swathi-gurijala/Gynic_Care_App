import { Home, Calendar, UserCircle, LogIn, Stethoscope, User, Bot, BookOpen, Settings } from "lucide-react";

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isLoggedIn: boolean;
}

export function Navigation({ currentPage, onNavigate, isLoggedIn }: NavigationProps) {
  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "doctors", label: "Doctors", icon: Stethoscope },
    { id: "tracker", label: "Tracker", icon: Calendar },
    { id: "ai-chat", label: "AI Chat", icon: Bot },
    { id: "health-tips", label: "Health Tips", icon: BookOpen },
    ...(isLoggedIn
      ? [
          { id: "profile", label: "Profile", icon: User },
          { id: "settings", label: "Settings", icon: Settings },
        ]
      : [{ id: "auth", label: "Login", icon: LogIn }]),
  ];

  return (
    <nav className="bg-white shadow-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button onClick={() => onNavigate("home")} className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
              <UserCircle className="w-6 h-6 text-white" />
            </div>
            <span className="text-primary hidden sm:inline">Gynic Care</span>
          </button>

          <div className="hidden lg:flex items-center gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  currentPage === item.id
                    ? "bg-primary/10 text-primary"
                    : "text-foreground/70 hover:text-primary hover:bg-primary/5"
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Mobile Navigation */}
          <div className="lg:hidden flex items-center gap-1 overflow-x-auto max-w-[60vw] hide-scrollbar">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center gap-1 px-2 py-1 rounded-lg transition-colors whitespace-nowrap ${
                  currentPage === item.id
                    ? "bg-primary/10 text-primary"
                    : "text-foreground/70 hover:text-primary"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-xs">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
