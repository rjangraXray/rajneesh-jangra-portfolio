import { useState, useRef, useEffect } from "react";
import { Brain, X, Send, Sparkles, User, RefreshCw, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  isLightTheme?: boolean;
}

interface Message {
  role: "user" | "model";
  content: string;
}

const PRESET_QUESTIONS = [
  "What are Rajneesh's main skills?",
  "Tell me about his role at Digio Gram.",
  "Does he have project management experience?",
  "How can I hire him?"
];

export default function AIAssistant({ isOpen, onClose, isLightTheme }: AIAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content: "Hello! I am Rajneesh's Virtual Agent. Ask me anything about his technical expertise in AI solutions, full-stack systems, or project coordination!"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg = textToSend.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg,
          history: messages.slice(1) // skip the initial greeting
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        setMessages((prev) => [...prev, { role: "model", content: data.reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { 
            role: "model", 
            content: "I encountered a minor connection glitch, but you can reach Rajneesh directly at ramylife0007@gmail.com. He'd love to chat!" 
          }
        ]);
      }
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { 
          role: "model", 
          content: "I'm offline for a split second. Feel free to contact Rajneesh at ramylife0007@gmail.com directly for a quick consult!" 
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        role: "model",
        content: "Chat cleared. I am Rajneesh Jangra's virtual operations assistant. How can I help you today?"
      }
    ]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Blur Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />

          {/* Drawer Body */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className={`relative flex h-full w-full max-w-md flex-col border-l shadow-2xl ${
              isLightTheme 
                ? "border-black/10 bg-white text-gray-900" 
                : "border-white/10 bg-[#0e0e15] text-white"
            }`}
          >
            {/* Header */}
            <div className={`flex items-center justify-between border-b px-6 py-4 ${
              isLightTheme ? "border-black/5 bg-gray-50" : "border-white/5 bg-[#12121c]"
            }`}>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <Brain className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold flex items-center gap-1.5">
                    Rajneesh's Agent <Sparkles className="h-3.5 w-3.5 text-accent animate-pulse" />
                  </h3>
                  <span className="text-[10px] text-emerald-500 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span> Live & Online
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={clearChat}
                  title="Reset Conversation"
                  className={`rounded-lg p-1.5 transition-colors ${
                    isLightTheme ? "hover:bg-black/5 text-gray-500" : "hover:bg-white/5 text-gray-400"
                  }`}
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
                <button
                  onClick={onClose}
                  className={`rounded-lg p-1.5 transition-colors ${
                    isLightTheme ? "hover:bg-black/5 text-gray-500" : "hover:bg-white/5 text-gray-400"
                  }`}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {messages.map((msg, index) => {
                const isModel = msg.role === "model";
                return (
                  <div
                    key={index}
                    className={`flex items-start gap-2.5 ${isModel ? "justify-start" : "justify-end"}`}
                  >
                    {isModel && (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                        <Brain className="h-4 w-4" />
                      </div>
                    )}
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                        isModel
                          ? isLightTheme
                            ? "bg-gray-100 text-gray-800 rounded-tl-none"
                            : "bg-white/5 text-gray-200 rounded-tl-none border border-white/5"
                          : "bg-primary text-white rounded-tr-none shadow-md"
                      }`}
                    >
                      {msg.content}
                    </div>
                    {!isModel && (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-secondary/15 text-secondary">
                        <User className="h-4 w-4" />
                      </div>
                    )}
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-start gap-2.5">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Brain className="h-4 w-4" />
                  </div>
                  <div className={`rounded-2xl rounded-tl-none px-4 py-2.5 text-xs flex items-center gap-1.5 ${
                    isLightTheme ? "bg-gray-100" : "bg-white/5 border border-white/5"
                  }`}>
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce"></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Presets Grid */}
            {messages.length === 1 && !isLoading && (
              <div className="px-6 py-2 border-t border-white/5">
                <p className={`text-[10px] mb-2 uppercase tracking-wider font-semibold ${
                  isLightTheme ? "text-gray-500" : "text-gray-400"
                }`}>Quick Questions</p>
                <div className="grid grid-cols-1 gap-1.5">
                  {PRESET_QUESTIONS.map((q, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(q)}
                      className={`text-left text-xs px-3 py-2 rounded-lg transition-colors flex items-center gap-2 border ${
                        isLightTheme 
                          ? "bg-gray-50 hover:bg-gray-100 text-gray-700 border-black/5" 
                          : "bg-white/5 hover:bg-white/10 text-gray-300 border-white/5"
                      }`}
                    >
                      <MessageSquare className="h-3 w-3 text-primary shrink-0" />
                      <span className="truncate">{q}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Box */}
            <div className={`p-4 border-t ${
              isLightTheme ? "border-black/5 bg-gray-50" : "border-white/5 bg-[#12121c]"
            }`}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(input);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  placeholder="Ask about skills, work, or services..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isLoading}
                  className={`w-full rounded-xl px-4 py-2.5 text-xs outline-none transition-colors border ${
                    isLightTheme 
                      ? "bg-white text-gray-900 border-black/10 focus:border-primary" 
                      : "bg-[#0b0b0f] text-white border-white/10 focus:border-primary"
                  }`}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="rounded-xl bg-primary p-2.5 text-white transition-opacity hover:opacity-90 disabled:opacity-50 shadow-md"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
