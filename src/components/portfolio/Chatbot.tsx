import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MessageSquare,
  X,
  Send,
  Maximize2,
  Minimize2,
  RotateCcw,
} from "lucide-react";
import { chatWithMegaBot, type ChatHistoryTurn } from "../../functions/chat";
import ReactMarkdown from "react-markdown";

type Message = {
  id: number;
  text: string;
  sender: "user" | "bot";
};

const MAX_INPUT_CHARS = 600;

const WELCOME_MESSAGE: Message = {
  id: 1,
  text: "Hi! I'm Meg.AI Assistant. Ask me anything about Mega Varshan's experience, skills, projects, or certifications.",
  sender: "bot",
};

const QUICK_OPTIONS = [
  { label: "His Experience", prompt: "Briefly summarize his experience." },
  { label: "Technical Skills", prompt: "What are his core domain and technical skills?" },
  { label: "Certifications", prompt: "What certifications does he hold?" },
  { label: "His Interests", prompt: "What are his main technical interests and focus areas?" },
  { label: "Connect", prompt: "How can I connect with him?" },
  { label: "Custom", prompt: null },
];

function getSessionId(): string {
  if (typeof window === "undefined") return "ssr";
  const key = "meg_ai_session_id";
  let id = window.sessionStorage.getItem(key);
  if (!id) {
    id = `sess_${Math.random().toString(36).slice(2, 12)}_${Date.now().toString(36)}`;
    window.sessionStorage.setItem(key, id);
  }
  return id;
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    const showTimer = setTimeout(() => setShowTooltip(true), 2000);
    const hideTimer = setTimeout(() => setShowTooltip(false), 10000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      setShowTooltip(false);
      setTimeout(() => inputRef.current?.focus(), 180);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    };
    const onCustomOpen = (e: Event) => {
      setIsOpen(true);
      const detail = (e as CustomEvent<{ prompt?: string }>).detail;
      if (detail?.prompt) {
        setTimeout(() => handleSendText(detail.prompt!), 220);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-meg-ai", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-meg-ai", onCustomOpen);
    };
  }, [isOpen, messages, isLoading]);

  const handleReset = () => {
    if (isLoading) return;
    setMessages([WELCOME_MESSAGE]);
    setInput("");
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const handleQuickOption = (prompt: string | null) => {
    if (prompt === null) {
      inputRef.current?.focus();
      return;
    }
    handleSendText(prompt);
  };

  const handleSendText = async (textToSend: string) => {
    const trimmed = textToSend.trim().slice(0, MAX_INPUT_CHARS);
    if (!trimmed || isLoading) return;

    const history: ChatHistoryTurn[] = messages
      .filter((m) => m.id !== WELCOME_MESSAGE.id)
      .slice(-10)
      .map((m) => ({
        role: m.sender === "user" ? "user" : "assistant",
        content: m.text,
      }));

    const userMsg: Message = { id: Date.now(), text: trimmed, sender: "user" };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await chatWithMegaBot({
        data: {
          message: trimmed,
          history,
          sessionId: getSessionId(),
        },
      });
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, text: response.text || "No response received.", sender: "bot" },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, text: "Communication error. Please try again.", sender: "bot" },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = () => handleSendText(input);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Simple Tooltip Bubble */}
      <AnimatePresence>
        {showTooltip && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.94, transition: { duration: 0.2 } }}
            className="fixed bottom-24 right-4 sm:right-6 z-50 flex items-center gap-3 rounded-2xl px-4 py-3 glass glow-border shadow-elevated cursor-pointer hover:scale-[1.03] transition-transform"
            onClick={() => setIsOpen(true)}
          >
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-[var(--neon)]">
              <img src="/meg-ai-logo.jpg" alt="Meg.AI Avatar" className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--neon)]">
                Online
              </span>
              <p className="text-sm font-bold text-white">Chat with Meg.AI</p>
            </div>

            <button
              aria-label="Dismiss chat prompt"
              className="absolute -top-2 -right-2 bg-black text-white rounded-full p-1 border border-[var(--border)] hover:bg-[var(--neon)] hover:text-black transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setShowTooltip(false);
              }}
            >
              <X className="h-3 w-3" />
            </button>

            <div className="absolute -bottom-1.5 right-6 h-3 w-3 rotate-45 border-b border-r border-white/10 bg-[#0f172a]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        aria-label={isOpen ? "Close Meg.AI chat" : "Open Meg.AI chat"}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-[var(--neon)] to-[var(--violet-glow)] text-white shadow-glow-strong transition-transform hover:scale-110 active:scale-95"
        whileHover={{ rotate: 8 }}
        whileTap={{ scale: 0.92 }}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </motion.button>

      {/* Simplified Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className={`fixed z-50 flex flex-col overflow-hidden rounded-2xl bg-[#030917]/95 backdrop-blur-2xl border border-white/10 shadow-2xl transition-all duration-300 ${
              isExpanded
                ? "bottom-4 right-4 left-4 sm:bottom-6 sm:right-6 sm:left-auto sm:w-[560px] h-[80vh]"
                : "bottom-22 right-4 left-4 sm:left-auto sm:right-6 sm:w-[360px] h-[min(470px,70vh)]"
            }`}
          >
            {/* Simple Header */}
            <div className="flex items-center gap-3 border-b border-white/10 bg-[#0a1526] px-4 py-3">
              <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full ring-2 ring-[var(--neon)]">
                <img src="/meg-ai-logo.jpg" alt="Meg.AI Avatar" className="h-full w-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-sm font-semibold text-white">
                  Meg.AI Assistant
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-[var(--neon)]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--neon)]" />
                  Online
                </div>
              </div>
              {messages.length > 1 && (
                <button
                  onClick={handleReset}
                  disabled={isLoading}
                  className="text-white/50 hover:text-white transition-colors p-1 disabled:opacity-30"
                  title="New chat"
                  aria-label="New chat"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="hidden sm:inline-flex text-white/50 hover:text-white transition-colors p-1"
                title={isExpanded ? "Minimize" : "Maximize"}
                aria-label={isExpanded ? "Minimize" : "Maximize"}
              >
                {isExpanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/50 hover:text-[var(--neon)] transition-colors p-1"
                aria-label="Close chat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
              {messages.map((msg, idx) => (
                <div key={msg.id} className="flex flex-col gap-2">
                  <div
                    className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                        msg.sender === "user"
                          ? "bg-gradient-to-r from-[var(--neon)] to-[#0ea5e9] text-[#04101f] font-medium rounded-br-sm"
                          : "bg-white/[0.06] border border-white/10 text-slate-100 rounded-bl-sm"
                      }`}
                    >
                      {msg.sender === "user" ? (
                        <p className="whitespace-pre-wrap break-words">{msg.text}</p>
                      ) : (
                        <div className="space-y-1.5 break-words">
                          <ReactMarkdown
                            components={{
                              ul: ({ node, ...props }) => (
                                <ul className="list-disc pl-4 space-y-1 text-slate-200" {...props} />
                              ),
                              ol: ({ node, ...props }) => (
                                <ol className="list-decimal pl-4 space-y-1 text-slate-200" {...props} />
                              ),
                              p: ({ node, ...props }) => <p className="leading-relaxed" {...props} />,
                              strong: ({ node, ...props }) => (
                                <strong className="font-semibold text-white" {...props} />
                              ),
                              a: ({ node, ...props }) => (
                                <a
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[var(--neon)] underline underline-offset-2 hover:text-white"
                                  {...props}
                                />
                              ),
                            }}
                          >
                            {msg.text}
                          </ReactMarkdown>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Clean Suggested Chips */}
                  {idx === 0 && messages.length === 1 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {QUICK_OPTIONS.map((opt) => (
                        <button
                          key={opt.label}
                          onClick={() => handleQuickOption(opt.prompt)}
                          disabled={isLoading}
                          className="bg-white/[0.04] border border-white/10 hover:bg-[var(--neon)]/15 hover:border-[var(--neon)]/50 hover:text-white transition-colors text-white/80 text-xs px-3 py-1.5 rounded-full"
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl px-4 py-3 bg-white/[0.06] border border-white/10 rounded-bl-sm flex gap-1.5 items-center">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--neon)] animate-bounce" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--neon)] animate-bounce [animation-delay:0.15s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--neon)] animate-bounce [animation-delay:0.3s]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Simple Input Area */}
            <div className="border-t border-white/10 bg-[#0a1526] p-3">
              <div className="flex items-center gap-2 rounded-full bg-black/40 px-4 py-2 ring-1 ring-white/10 focus-within:ring-[var(--neon)]/70">
                <input
                  ref={inputRef}
                  id="chatbot-input"
                  type="text"
                  maxLength={MAX_INPUT_CHARS}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none disabled:opacity-50"
                  disabled={isLoading}
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  aria-label="Send message"
                  className="text-[var(--neon)] transition-colors hover:text-white disabled:opacity-35"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
