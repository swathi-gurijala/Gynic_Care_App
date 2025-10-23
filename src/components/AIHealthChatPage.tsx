import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Volume2, AlertCircle, Stethoscope } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import { ChatBubble } from "./reusable/ChatBubble";
import { GradientButton } from "./reusable/GradientButton";
import { IconBox } from "./reusable/IconBox";

interface AIHealthChatPageProps {
  onNavigate: (page: string) => void;
}

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  hasVoice?: boolean;
  suggestDoctor?: boolean;
}

export function AIHealthChatPage({ onNavigate }: AIHealthChatPageProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your AI Health Assistant. I can help you with questions about women's health, menstrual cycles, nutrition, and general wellness. How can I assist you today?",
      sender: "bot",
      hasVoice: true,
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const quickQuestions = [
    "I have irregular cycles",
    "What food helps with cramps?",
    "How to track ovulation?",
    "Tips for PCOS management",
  ];

  useEffect(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollTop = viewportRef.current.scrollHeight;
    }
  }, [messages]);

  const generateBotResponse = (userMessage: string): Message => {
    const lowerMessage = userMessage.toLowerCase();
    
    let response = "";
    let suggestDoctor = false;

    if (lowerMessage.includes("irregular") || lowerMessage.includes("cycle")) {
      response = "Irregular menstrual cycles can be caused by various factors including stress, hormonal imbalances, PCOS, or lifestyle changes. Here are some tips:\n\n• Track your cycle for 2-3 months to identify patterns\n• Maintain a healthy weight\n• Manage stress through yoga or meditation\n• Ensure adequate sleep (7-8 hours)\n• Consider vitamin supplements like B-complex\n\nIf irregularity persists for more than 3 months, I recommend consulting a gynecologist.";
      suggestDoctor = true;
    } else if (lowerMessage.includes("cramp") || lowerMessage.includes("pain")) {
      response = "Period cramps can be quite uncomfortable. Here are some foods and remedies that can help:\n\n🥗 Foods that help:\n• Leafy greens (spinach, kale)\n• Ginger tea\n• Dark chocolate\n• Bananas (rich in potassium)\n• Salmon (omega-3 fatty acids)\n\n💊 Other remedies:\n• Apply heating pad\n• Light exercise or yoga\n• Stay hydrated\n• Avoid caffeine and salty foods\n\nIf pain is severe or affects daily activities, please consult a doctor.";
    } else if (lowerMessage.includes("ovulation") || lowerMessage.includes("fertile")) {
      response = "Tracking ovulation can help you understand your fertile window. Here's how:\n\n📅 Methods:\n• Calendar method: Ovulation typically occurs 14 days before your next period\n• Basal body temperature: Track temperature daily (rises after ovulation)\n• Cervical mucus: Becomes clear and stretchy during ovulation\n• Ovulation test kits: Available at pharmacies\n\nOur Period Tracker feature can help you predict ovulation. Would you like to try it?";
    } else if (lowerMessage.includes("pcos")) {
      response = "PCOS (Polycystic Ovary Syndrome) management involves lifestyle modifications and medical care:\n\n🥗 Diet:\n• Low-glycemic foods\n• Lean proteins\n• Lots of vegetables\n• Avoid processed foods and sugar\n\n🏃‍♀️ Exercise:\n• 30 minutes daily\n• Combination of cardio and strength training\n\n💊 Medical:\n• Birth control pills (to regulate periods)\n• Metformin (for insulin resistance)\n• Anti-androgen medications\n\nI strongly recommend consulting an endocrinologist or gynecologist for personalized treatment.";
      suggestDoctor = true;
    } else if (lowerMessage.includes("weight") || lowerMessage.includes("diet")) {
      response = "Maintaining a healthy weight is important for hormonal balance. Here are some tips:\n\n🍎 Nutrition:\n• Eat balanced meals with protein, healthy fats, and complex carbs\n• Include plenty of fruits and vegetables\n• Stay hydrated (8-10 glasses of water)\n• Limit processed foods and sugar\n\n🏃‍♀️ Exercise:\n• 150 minutes of moderate activity per week\n• Include strength training 2-3 times weekly\n• Find activities you enjoy\n\nConsider consulting our nutritionist for a personalized diet plan!";
      suggestDoctor = true;
    } else if (lowerMessage.includes("pregnancy") || lowerMessage.includes("pregnant")) {
      response = "Pregnancy is a beautiful journey that requires proper care. Here are some general tips:\n\n✨ Early Pregnancy:\n• Take prenatal vitamins (especially folic acid)\n• Attend all prenatal check-ups\n• Avoid alcohol, smoking, and certain medications\n• Eat a balanced, nutritious diet\n• Stay active with safe exercises\n\n⚠️ Important: Please consult with an obstetrician for proper prenatal care and guidance throughout your pregnancy journey.";
      suggestDoctor = true;
    } else {
      response = "I understand you have a health concern. While I can provide general wellness information, I recommend consulting with a certified healthcare professional for personalized medical advice.\n\nOur platform connects you with:\n• Gynecologists\n• Nutritionists\n• Fertility Specialists\n• Endocrinologists\n\nWould you like me to help you book an appointment?";
      suggestDoctor = true;
    }

    return {
      id: messages.length + 2,
      text: response,
      sender: "bot",
      hasVoice: true,
      suggestDoctor,
    };
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputMessage,
      sender: "user",
    };

    setMessages([...messages, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = generateBotResponse(inputMessage);
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickQuestion = (question: string) => {
    setInputMessage(question);
  };

  const playVoice = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50/30 to-white py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 shadow-soft-lg">
            <Bot className="w-8 h-8 text-white" />
          </div>
          <h1 className="mb-3 text-primary">AI Health Assistant</h1>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Ask me anything about women's health, wellness, and get instant AI-powered guidance
          </p>
        </div>

        {/* Quick Questions */}
        {messages.length <= 1 && (
          <div className="mb-6">
            <p className="text-foreground/60 mb-3 text-center">Try asking:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickQuestion(question)}
                  className="flex items-start gap-3 p-4 border-2 border-primary/20 hover:border-primary hover:bg-primary/5 text-left rounded-2xl transition-all duration-300 shadow-soft hover:shadow-soft-lg"
                >
                  <IconBox icon={Bot} size="sm" />
                  <span>{question}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Chat Area */}
        <Card className="rounded-3xl shadow-soft-xl border-primary/10 bg-white overflow-hidden">
          <ScrollArea className="h-[500px]">
            <div ref={viewportRef} className="p-6 space-y-4">
              {messages.map((message) => (
                <div key={message.id}>
                  <ChatBubble message={message.text} sender={message.sender}>
                    {message.hasVoice && message.sender === "bot" && (
                      <Button
                        onClick={() => playVoice(message.text)}
                        variant="ghost"
                        size="sm"
                        className="mt-2 text-primary hover:bg-primary/10 rounded-lg"
                      >
                        <Volume2 className="w-4 h-4 mr-2" />
                        Play Voice
                      </Button>
                    )}
                  </ChatBubble>

                  {message.suggestDoctor && (
                    <div className="ml-14 mt-3">
                      <Alert className="border-primary/20 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl shadow-soft">
                        <AlertCircle className="h-4 w-4 text-primary" />
                        <AlertDescription className="flex items-center justify-between">
                          <span className="text-foreground/70">
                            Based on your query, consulting a doctor is recommended
                          </span>
                          <GradientButton
                            onClick={() => onNavigate("doctors")}
                            icon={Stethoscope}
                            variant="primary"
                            size="sm"
                            className="ml-4"
                          >
                            Find Doctor
                          </GradientButton>
                        </AlertDescription>
                      </Alert>
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-3 justify-start">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-soft">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div className="bg-gradient-to-br from-pink-50 to-purple-50/50 rounded-3xl rounded-bl-md border border-primary/10 p-4 shadow-soft">
                    <div className="flex gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-100" />
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-200" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="border-t border-primary/10 p-4 bg-gradient-to-r from-pink-50/50 to-purple-50/50">
            <div className="flex gap-3">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Ask me about your health concerns..."
                className="flex-1 rounded-2xl border-primary/20 focus:border-primary bg-white shadow-soft"
              />
              <GradientButton
                onClick={handleSendMessage}
                disabled={!inputMessage.trim()}
                icon={Send}
                variant="primary"
                size="md"
              />
            </div>
            <p className="text-center text-foreground/50 mt-3">
              AI-powered health assistant • Not a substitute for professional medical advice
            </p>
          </div>
        </Card>

        {/* Disclaimer */}
        <div className="mt-6">
          <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 px-4 py-2">
            ⚠️ Disclaimer: This AI provides general information only. Always consult a healthcare professional for medical advice.
          </Badge>
        </div>
      </div>
    </div>
  );
}
