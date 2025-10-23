import { useState } from "react";
import { MessageCircle, X, Home, Calendar, Stethoscope, User, Send, Sparkles, Heart } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { ChatBubble } from "./reusable/ChatBubble";
import { GradientButton } from "./reusable/GradientButton";

interface ChatBotProps {
  onNavigate: (page: string) => void;
  isLoggedIn: boolean;
}

export function ChatBot({ onNavigate, isLoggedIn }: ChatBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your Gynic Care assistant. How can I help you today?",
      sender: "bot",
    },
  ]);

  const quickActions = [
    { id: "doctors", label: "Find a Doctor", icon: Stethoscope, page: "doctors" },
    { id: "tracker", label: "Track Period", icon: Calendar, page: "tracker" },
    { id: "home", label: "Go to Home", icon: Home, page: "home" },
    ...(isLoggedIn
      ? [{ id: "profile", label: "My Profile", icon: User, page: "profile" }]
      : []),
  ];

  const healthTips = [
    "💧 Stay hydrated! Drink at least 8 glasses of water daily for better menstrual health.",
    "🧘‍♀️ Regular exercise can help reduce menstrual cramps and improve mood.",
    "🥗 Include iron-rich foods in your diet, especially during your period.",
    "😴 Get 7-8 hours of quality sleep to maintain hormonal balance.",
    "🌿 Consider herbal teas like chamomile or ginger to ease period discomfort.",
    "📊 Track your cycle regularly to better understand your body's patterns.",
  ];

  const handleQuickAction = (page: string, label: string) => {
    setMessages([
      ...messages,
      { id: messages.length + 1, text: label, sender: "user" },
      {
        id: messages.length + 2,
        text: `Taking you to ${label.toLowerCase()}...`,
        sender: "bot",
      },
    ]);

    setTimeout(() => {
      onNavigate(page);
      setIsOpen(false);
      // Reset messages after navigation
      setTimeout(() => {
        setMessages([
          {
            id: 1,
            text: "Hi! I'm your Gynic Care assistant. How can I help you today?",
            sender: "bot",
          },
        ]);
      }, 300);
    }, 500);
  };

  const handleGetTip = () => {
    const randomTip = healthTips[Math.floor(Math.random() * healthTips.length)];
    setMessages([
      ...messages,
      { id: messages.length + 1, text: "Give me a health tip", sender: "user" },
      { id: messages.length + 2, text: randomTip, sender: "bot" },
    ]);
  };

  return (
    <>
      {/* Chat Window */}
      <div
        className={`fixed bottom-24 right-4 sm:right-6 z-50 transition-all duration-300 ${
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <Card className="w-[calc(100vw-2rem)] sm:w-96 rounded-3xl shadow-soft-2xl border-primary/20 overflow-hidden bg-white">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-pink-500 p-4 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white">Gynic Care Assistant</h3>
                  <p className="text-white/80">Always here to help</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 h-8 w-8 p-0 rounded-full"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <ScrollArea className="h-80 p-4 bg-gradient-to-b from-pink-50/30 to-white">
            <div className="space-y-3">
              {messages.map((message) => (
                <ChatBubble
                  key={message.id}
                  message={message.text}
                  sender={message.sender}
                />
              ))}
            </div>
          </ScrollArea>

          {/* Quick Actions */}
          <div className="p-4 bg-gradient-to-r from-pink-50/50 to-purple-50/50 border-t border-primary/10">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-primary">Quick Actions</span>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              {quickActions.map((action) => (
                <button
                  key={action.id}
                  onClick={() => handleQuickAction(action.page, action.label)}
                  className="flex items-center justify-start gap-2 px-3 py-2 border-2 border-primary/20 hover:border-primary hover:bg-primary/5 text-foreground rounded-xl transition-all shadow-soft hover:shadow-soft-lg"
                >
                  <action.icon className="w-4 h-4 text-primary" />
                  <span className="text-sm">{action.label}</span>
                </button>
              ))}
            </div>

            {/* Health Tip Button */}
            <GradientButton
              onClick={handleGetTip}
              icon={Heart}
              variant="secondary"
              size="sm"
              fullWidth
            >
              Get Health Tip
            </GradientButton>
          </div>
        </Card>
      </div>

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-4 sm:right-6 z-50 w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-primary to-pink-500 text-white rounded-full shadow-soft-xl hover:shadow-soft-2xl transition-all duration-300 flex items-center justify-center group hover:scale-110 ${
          isOpen ? "rotate-0" : "rotate-0 hover:rotate-12"
        }`}
        aria-label="Toggle chat assistant"
      >
        {isOpen ? (
          <X className="w-6 h-6 sm:w-7 sm:h-7" />
        ) : (
          <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 group-hover:scale-110 transition-transform" />
        )}
        
        {/* Notification Pulse */}
        {!isOpen && (
          <>
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full animate-ping" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center shadow-soft">
              <span className="w-2 h-2 bg-gradient-to-r from-primary to-pink-500 rounded-full" />
            </span>
          </>
        )}
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/10 z-40 sm:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
