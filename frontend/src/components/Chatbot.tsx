"use strict";
"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

interface Message {
  id: string;
  type: 'user' | 'bot';
  text: string;
}

export default function Chatbot() {
  const { t, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const pathname = usePathname();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize or update welcome message when language changes
  useEffect(() => {
    // Only reset if empty or language changed
    setMessages(prev => {
      if (prev.length === 0) {
        return [{
          id: 'welcome',
          type: 'bot',
          text: t("chatbot.welcome")
        }];
      }
      return prev;
    });
  }, [language, t]);

  // Force update initial message if it's the only one
  useEffect(() => {
    setMessages([{
      id: 'welcome',
      type: 'bot',
      text: t("chatbot.welcome")
    }]);
  }, [language, t]);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  // Hide chatbot on dashboard, signup, and login pages
  if (pathname.startsWith("/dashboard") || pathname.startsWith("/signup") || pathname.startsWith("/login")) {
    return null;
  }

  // Define questions dynamically using translations
  // We explicitly list the 9 keys we added to translations
  const localizedQuestions = [
    { q: t("chat.q1"), a: t("chat.a1") },
    { q: t("chat.q2"), a: t("chat.a2") },
    { q: t("chat.q3"), a: t("chat.a3") },
    { q: t("chat.q4"), a: t("chat.a4") },
    { q: t("chat.q5"), a: t("chat.a5") },
    { q: t("chat.q6"), a: t("chat.a6") },
    { q: t("chat.q7"), a: t("chat.a7") },
    { q: t("chat.q8"), a: t("chat.a8") },
    { q: t("chat.q9"), a: t("chat.a9") }
  ];

  const handleQuestionClick = async (question: string, answer: string) => {
    // 1. Add User Message
    const userMsg: Message = {
      id: Date.now().toString(),
      type: 'user',
      text: question
    };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    // 2. Simulate Delay for "Thinking"
    setTimeout(() => {
      setIsTyping(false);

      // 3. Add Bot Answer
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        text: answer
      };
      setMessages(prev => [...prev, botMsg]);
    }, 1500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end print:hidden">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-300 h-[500px]">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 flex justify-between items-center text-white shadow-md z-10">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-sm tracking-wide">{t("chatbot.assistantName")}</h3>
                <p className="text-[10px] text-blue-100 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                  {t("chatbot.online")}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 p-1.5 rounded-full transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>

          {/* Chat Content */}
          <div className="flex-1 overflow-y-auto bg-gray-50/50 p-4 flex flex-col gap-4">

            {/* Messages Area */}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[85%] p-3.5 text-sm rounded-2xl shadow-sm ${msg.type === 'bot'
                  ? "bg-white border border-gray-100 rounded-tl-none self-start text-gray-700"
                  : "bg-blue-600 text-white rounded-tr-none self-end"
                  }`}
              >
                {msg.text}
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="bg-white border border-gray-100 p-3.5 rounded-2xl rounded-tl-none self-start shadow-sm w-16">
                <div className="flex gap-1 justify-center">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}

            {/* Scrolling Anchor */}
            <div ref={messagesEndRef} />
          </div>

          {/* Prompt Area (Only show when not typing) */}
          <div className="p-3 bg-white border-t border-gray-100 max-h-[160px] overflow-y-auto custom-scrollbar">
            {!isTyping && (
              <div className="flex flex-col gap-2">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                  {messages.length > 1 ? t("chatbot.askElse") : t("chatbot.suggested")}
                </p>
                {localizedQuestions.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuestionClick(item.q, item.a)}
                    className="text-left px-3 py-2.5 bg-gray-50 hover:bg-blue-50 border border-gray-100 hover:border-blue-200 rounded-xl text-xs sm:text-sm text-gray-700 hover:text-blue-700 transition-all active:scale-[0.98]"
                  >
                    {item.q}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-blue-500/30 shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 z-50 ${isOpen ? "bg-gray-900 rotate-90" : "bg-gradient-to-r from-blue-600 to-blue-700"
          }`}
      >
        {isOpen ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        ) : (
          <div className="relative">
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 border-2 border-white rounded-full animate-ping"></span>
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              <path d="M8 10h8" />
              <path d="M8 14h5" />
            </svg>
          </div>
        )}
      </button>
    </div>
  );
}
