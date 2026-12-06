"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  MessageSquare,
  X,
  Send,
  Trash2,
  Sparkles,
  AlertCircle,
  CornerDownLeft,
  Bot,
  User,
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "model";
  content: string;
}

const SUGGESTED_QUESTIONS = [
  "What are Yash's top projects?",
  "What is his tech stack?",
  "Where has he interned?",
  "What hackathons has he led?",
];

const MAX_CHAR_COUNT = 500;

export function ChatWidgetSlot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const shouldReduceMotion = useReducedMotion();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of messages container
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      // Auto-focus textarea on desktop
      if (typeof window !== "undefined" && window.innerWidth >= 640) {
        setTimeout(() => textareaRef.current?.focus(), 150);
      }
    }
  }, [isOpen, messages, scrollToBottom]);

  // Handle Escape key to close panel
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const messageContent = (textToSend ?? input).trim();
    if (!messageContent || isLoading) return;

    if (messageContent.length > MAX_CHAR_COUNT) {
      setError(`Message exceeds limit of ${MAX_CHAR_COUNT} characters.`);
      return;
    }

    setError(null);
    setInput("");

    // Create user message
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: messageContent,
    };

    // Placeholder model message to stream into
    const assistantMsgId = `model-${Date.now()}`;
    const initialAssistantMsg: Message = {
      id: assistantMsgId,
      role: "model",
      content: "",
    };

    // Prepare history (max 10 recent messages)
    const currentHistory = [...messages, userMsg];
    setMessages([...currentHistory, initialAssistantMsg]);
    setIsLoading(true);

    try {
      const historyPayload = messages.slice(-10).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: messageContent,
          history: historyPayload,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        const errMsg =
          errorData?.error ||
          (res.status === 429
            ? "Rate limit exceeded. Please wait a minute before sending another message."
            : "An error occurred while communicating with the assistant.");
        
        setError(errMsg);
        // Remove empty assistant placeholder if failed
        setMessages((prev) => prev.filter((m) => m.id !== assistantMsgId));
        setIsLoading(false);
        return;
      }

      if (!res.body) {
        throw new Error("No response body received from server.");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        accumulatedText += chunk;

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMsgId ? { ...msg, content: accumulatedText } : msg
          )
        );
      }
    } catch {
      setError("Unable to connect to the assistant. Please try again.");
      setMessages((prev) => prev.filter((m) => m.id !== assistantMsgId));
    } finally {
      setIsLoading(false);
      if (typeof window !== "undefined" && window.innerWidth >= 640) {
        setTimeout(() => textareaRef.current?.focus(), 50);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([]);
    setError(null);
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close portfolio assistant" : "Ask about Yash - Chat Assistant"}
        aria-expanded={isOpen}
        whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
        whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-accent text-background shadow-accent-md hover:shadow-accent-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.div
              key="close-icon"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="chat-icon"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="relative"
            >
              <MessageSquare className="w-6 h-6 fill-current" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary"></span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="chat-widget-title"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.95, y: 15 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.95, y: 15 }
            }
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 sm:inset-auto sm:bottom-24 sm:right-6 z-[60] flex flex-col w-full h-full sm:w-[380px] sm:h-[540px] sm:max-h-[85vh] bg-surface border border-surface-border sm:rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-surface-border bg-surface-subtle">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-accent/15 border border-accent/25 flex items-center justify-center text-accent">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h2
                    id="chat-widget-title"
                    className="text-sm font-semibold text-foreground flex items-center gap-1.5"
                  >
                    Ask about Yash
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  </h2>
                  <p className="text-[11px] text-muted">
                    Answers come only from Yash&apos;s resume.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={clearChat}
                    title="Clear conversation"
                    aria-label="Clear conversation"
                    className="p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-surface-hover transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close chat panel (Esc)"
                  aria-label="Close chat panel"
                  className="p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-surface-hover transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Conversation Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs sm:text-sm bg-surface">
              {/* Empty State / Suggested Chips */}
              {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-center py-6 px-2">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-3">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-medium text-foreground mb-1">
                    Have a question?
                  </h3>
                  <p className="text-xs text-muted mb-5 max-w-[260px]">
                    Ask anything about Yash&apos;s skills, projects, internships, or education.
                  </p>

                  <div className="w-full space-y-2 text-left">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-muted block px-1">
                      Suggested questions
                    </span>
                    <div className="flex flex-col gap-1.5">
                      {SUGGESTED_QUESTIONS.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => handleSendMessage(q)}
                          className="w-full text-left px-3 py-2.5 text-xs rounded-xl bg-surface-subtle hover:bg-surface-hover text-foreground/85 hover:text-foreground border border-surface-border hover:border-accent/40 transition-all active:scale-[0.98] focus:outline-none focus-visible:ring-1 focus-visible:ring-accent cursor-pointer"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Message List */}
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.role === "model" && (
                    <div className="w-6 h-6 rounded-md bg-accent/15 border border-accent/25 flex items-center justify-center text-accent shrink-0 mt-0.5">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed break-words whitespace-pre-wrap ${
                      msg.role === "user"
                        ? "bg-accent text-background font-medium rounded-tr-xs shadow-accent-sm"
                        : "bg-surface-subtle text-foreground border border-surface-border rounded-tl-xs"
                    }`}
                  >
                    {msg.content || (
                      <span className="inline-flex items-center gap-1 text-muted">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" />
                        <span className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce [animation-delay:0.15s]" />
                        <span className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce [animation-delay:0.3s]" />
                      </span>
                    )}
                  </div>

                  {msg.role === "user" && (
                    <div className="w-6 h-6 rounded-md bg-surface-hover border border-surface-border text-foreground flex items-center justify-center shrink-0 mt-0.5">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              ))}

              {/* Error Banner */}
              {error && (
                <div className="flex items-start gap-2 p-3 rounded-xl bg-danger/10 border border-danger/30 text-danger text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-danger" />
                  <div className="flex-1">{error}</div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input & Footer */}
            <div className="p-3 border-t border-surface-border bg-surface-subtle space-y-1.5">
              <div className="relative flex items-end rounded-xl bg-surface border border-surface-border focus-within:border-accent/60 transition-colors">
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(e) => {
                    if (e.target.value.length <= MAX_CHAR_COUNT) {
                      setInput(e.target.value);
                      if (error) setError(null);
                    }
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask a question about Yash..."
                  aria-label="Ask a question about Yash"
                  rows={2}
                  disabled={isLoading}
                  className="w-full resize-none bg-transparent px-3 py-2 text-xs sm:text-sm text-foreground placeholder:text-muted focus:outline-none disabled:opacity-50 min-h-[46px] max-h-[96px]"
                />

                <div className="p-1.5">
                  <button
                    type="button"
                    onClick={() => handleSendMessage()}
                    disabled={!input.trim() || isLoading}
                    aria-label="Send question"
                    className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-accent text-background hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed transition-all focus:outline-none focus-visible:ring-1 focus-visible:ring-accent cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Counter & Hint */}
              <div className="flex items-center justify-between text-[11px] text-muted px-1 font-mono">
                <span className="hidden sm:inline-flex items-center gap-1">
                  <CornerDownLeft className="w-3 h-3 text-muted" />
                  Enter to send, Shift+Enter for new line
                </span>
                <span className="sm:hidden">Enter to send</span>
                <span
                  className={
                    input.length >= MAX_CHAR_COUNT
                      ? "text-danger"
                      : input.length > MAX_CHAR_COUNT * 0.8
                      ? "text-warning"
                      : "text-muted"
                  }
                >
                  {input.length}/{MAX_CHAR_COUNT}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
