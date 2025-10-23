import { Bot, User } from "lucide-react";
import { ReactNode } from "react";

interface ChatBubbleProps {
  message: string;
  sender: "user" | "bot";
  children?: ReactNode;
}

export function ChatBubble({ message, sender, children }: ChatBubbleProps) {
  return (
    <div className={`flex gap-3 ${sender === "user" ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-4 duration-300`}>
      {sender === "bot" && (
        <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center flex-shrink-0 shadow-soft">
          <Bot className="w-5 h-5 text-white" />
        </div>
      )}

      <div
        className={`max-w-[80%] p-4 shadow-soft ${
          sender === "user"
            ? "bg-gradient-to-r from-primary to-pink-500 text-white rounded-3xl rounded-br-md"
            : "bg-gradient-to-br from-pink-50 via-white to-purple-50/50 text-foreground rounded-3xl rounded-bl-md border border-primary/10"
        }`}
      >
        <p
          className={`whitespace-pre-line ${
            sender === "user" ? "text-white" : "text-foreground"
          }`}
        >
          {message}
        </p>
        {children}
      </div>

      {sender === "user" && (
        <div className="w-10 h-10 bg-gradient-to-br from-secondary to-purple-400 rounded-full flex items-center justify-center flex-shrink-0 shadow-soft">
          <User className="w-5 h-5 text-white" />
        </div>
      )}
    </div>
  );
}
