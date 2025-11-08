import { useState, useRef, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { groqService } from "../services/groq-service";
import toast from "react-hot-toast";

interface Message {
  id: string;
  content: string;
  sender: "user" | "bot" | "system";
  timestamp: Date;
  isSessionEvent?: boolean;
}

interface ChatbotModalProps {
  isOpen: boolean;
  onClose: () => void;
  isMinimized: boolean;
  onMinimize: () => void;
  onMaximize: () => void;
}

const SESSION_START_MESSAGE: Message = {
  id: "session-start",
  content: "🔗 Started a conversation with Brook AI",
  sender: "system",
  timestamp: new Date(),
  isSessionEvent: true,
};

const INITIAL_MESSAGE: Message = {
  id: "initial",
  content: "Hi! I'm Brook, your BookTix assistant. How can I help you today?",
  sender: "bot",
  timestamp: new Date(),
};

const QUICK_QUESTIONS = [
  { id: 1, text: "How do I book tickets?", icon: "🎫" },
  { id: 2, text: "What payment methods do you accept?", icon: "💳" },
  { id: 3, text: "Can I get a refund?", icon: "💰" },
  { id: 4, text: "How do I receive my tickets?", icon: "📧" },
  { id: 5, text: "What is BookTix?", icon: "❓" },
];

export const ChatbotModal = ({
  isOpen,
  onClose,
  isMinimized,
  onMinimize,
  onMaximize,
}: ChatbotModalProps) => {
  const [messages, setMessages] = useState<Message[]>([
    SESSION_START_MESSAGE,
    INITIAL_MESSAGE,
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickQuestions, setShowQuickQuestions] = useState(true);
  const [isSessionActive, setIsSessionActive] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Reset conversation only when completely closed (not just minimized)
  useEffect(() => {
    if (!isOpen && !isMinimized) {
      setMessages([SESSION_START_MESSAGE, INITIAL_MESSAGE]);
      setInputValue("");
      setShowQuickQuestions(true);
      setIsSessionActive(true);
    }
  }, [isOpen, isMinimized]);

  const handleRenewSession = () => {
    const newSessionId = Date.now().toString();
    setIsSessionActive(true);
    setShowQuickQuestions(true);

    const sessionRenewMessage: Message = {
      id: `session-renew-${newSessionId}`,
      content: "🔄 Session renewed - Started a new conversation with Brook AI",
      sender: "system",
      timestamp: new Date(),
      isSessionEvent: true,
    };

    const welcomeBackMessage: Message = {
      id: `welcome-${newSessionId}`,
      content:
        "Welcome back! I'm ready to assist you. What can I help you with?",
      sender: "bot",
      timestamp: new Date(),
    };

    // Clear all previous messages and start fresh
    setMessages([sessionRenewMessage, welcomeBackMessage]);
  };

  const handleQuickQuestion = (question: string) => {
    // Trigger send directly with the question
    handleSend(question);
  };

  const handleSend = async (customMessage?: string) => {
    const messageToSend = customMessage || inputValue.trim();
    if (!messageToSend || isTyping || !isSessionActive) return;

    // Hide quick questions after first user message
    setShowQuickQuestions(false);

    const userMessage: Message = {
      id: Date.now().toString(),
      content: messageToSend,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentInput = messageToSend;
    setInputValue("");
    setIsTyping(true);

    try {
      // Build conversation history for Groq
      const conversationHistory = messages
        .filter((msg) => msg.id !== "initial") // Exclude initial greeting
        .map((msg) => ({
          role:
            msg.sender === "user" ? ("user" as const) : ("assistant" as const),
          content: msg.content,
        }));

      // Add system prompt and current user message
      const groqMessages = [
        groqService.createSystemPrompt(),
        ...conversationHistory,
        { role: "user" as const, content: currentInput },
      ];

      // Get response from Groq
      const botResponse = await groqService.sendMessage(groqMessages);

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: botResponse,
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Error getting bot response:", error);
      toast.error("Failed to get response. Please try again.");

      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content:
          "I'm having trouble connecting right now. Please try again in a moment.",
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Minimized View
  if (isMinimized) {
    return (
      <div className="fixed bottom-[calc(1.5rem+3.5rem+0.5rem)] right-6 z-30 animate-in fade-in slide-in-from-right-2 duration-300">
        <div className="relative">
          <button
            onClick={onMaximize}
            className="group bg-card border border-border/50 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 p-4 w-80 hover:scale-[1.02]"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center relative">
                  <svg
                    className="w-5 h-5 text-primary-foreground"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                  {isSessionActive && (
                    <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></span>
                  )}
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-sm">Brook AI</h4>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    {isSessionActive ? (
                      <>
                        <span className="inline-block w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                        <span>Active session</span>
                      </>
                    ) : (
                      <>
                        <span className="inline-block w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                        <span>Session ended</span>
                      </>
                    )}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                  {messages.filter((m) => !m.isSessionEvent).length} messages
                </div>
                <svg
                  className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="18 15 12 9 6 15" />
                </svg>
              </div>
            </div>
          </button>

          {/* Close button - Top Right Edge */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="absolute top-0 right-0 w-6 h-6 bg-destructive rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg group"
          >
            <svg
              className="w-3 h-3 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    );
  }

  return (
    <Dialog open={isOpen && !isMinimized} onOpenChange={onClose} modal={false}>
      <DialogContent
        className="max-w-md w-full h-[600px] flex flex-col p-0 !translate-x-0 !translate-y-0 fixed bottom-6 right-6 top-auto left-auto shadow-2xl border-2"
        showCloseButton={false}
      >
        {/* Custom Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-sm opacity-70 hover:opacity-100 transition-all duration-200 z-50 flex items-center justify-center hover:bg-accent hover:text-accent-foreground p-1 group"
          title="Close"
        >
          <svg
            className="w-4 h-4 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-90"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Minimize Button - Next to Close Button */}
        <button
          onClick={onMinimize}
          className="absolute top-4 right-12 rounded-sm opacity-70 hover:opacity-100 transition-all duration-200 z-50 flex items-center justify-center hover:bg-accent hover:text-accent-foreground p-1 group"
          title="Minimize"
        >
          <svg
            className="w-4 h-4 transition-transform duration-200 group-hover:scale-110"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="19 9 12 16 5 9" />
          </svg>
        </button>

        <DialogHeader className="p-6 pb-4 border-b">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center relative ${
                !isSessionActive ? "opacity-50" : ""
              }`}
            >
              <svg
                className="w-5 h-5 text-primary-foreground"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              {isSessionActive && (
                <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></span>
              )}
            </div>
            <div>
              <DialogTitle>Brook AI Assistant</DialogTitle>
              <DialogDescription className="flex items-center gap-2">
                {isSessionActive ? (
                  <>
                    <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span>Live session active</span>
                  </>
                ) : (
                  <>
                    <span className="inline-block w-2 h-2 bg-gray-400 rounded-full"></span>
                    <span>Session ended</span>
                  </>
                )}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => {
            // System/Session Event Messages
            if (message.sender === "system" && message.isSessionEvent) {
              return (
                <div key={message.id} className="flex justify-center my-4">
                  <div className="px-4 py-2 rounded-full bg-muted/60 border border-border/50 text-xs text-muted-foreground">
                    {message.content}
                  </div>
                </div>
              );
            }

            // Regular Messages
            return (
              <div
                key={message.id}
                className={`flex ${
                  message.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.sender === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Quick Questions */}
          {showQuickQuestions &&
            messages.length === 2 &&
            !isTyping &&
            isSessionActive && (
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground text-center mb-3">
                  Quick Questions:
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {QUICK_QUESTIONS.map((question) => (
                    <button
                      key={question.id}
                      onClick={() => handleQuickQuestion(question.text)}
                      className="flex items-center gap-2 p-3 rounded-lg border border-border/50 bg-background hover:bg-muted/30 transition-all text-left text-sm group"
                    >
                      <span className="text-lg">{question.icon}</span>
                      <span className="flex-1 group-hover:text-primary transition-colors">
                        {question.text}
                      </span>
                      <svg
                        className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
            )}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-muted rounded-lg p-3">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" />
                  <div
                    className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  />
                  <div
                    className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"
                    style={{ animationDelay: "0.4s" }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Renew Session Button */}
          {!isSessionActive && !isTyping && (
            <div className="flex justify-center mt-6">
              <Button
                onClick={handleRenewSession}
                className="shadow-lg"
                size="sm"
              >
                <svg
                  className="w-4 h-4 mr-2"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="23 4 23 10 17 10" />
                  <polyline points="1 20 1 14 7 14" />
                  <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
                </svg>
                Renew Session
              </Button>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area - Only show when session is active */}
        {isSessionActive && (
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1"
              />
              <Button
                onClick={() => handleSend()}
                disabled={!inputValue.trim() || isTyping}
                className="px-4"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
