"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import chatbotData from "@/data/chatbot.json";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState<number | null>(null);
  const pathname = usePathname();

  // Hide chatbot on dashboard pages
  if (pathname.startsWith("/dashboard")) {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-blue-600 p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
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
                <h3 className="font-semibold text-sm">SmartFasal Assistant</h3>
                <p className="text-[10px] text-blue-100">Online | Always here to help</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/10 p-1 rounded-full transition-colors"
            >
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
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>

          {/* Chat Content */}
          <div className="flex-1 p-4 max-h-[400px] overflow-y-auto bg-gray-50 flex flex-col gap-4">
            <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 text-sm text-gray-700">
              Namaste! 🙏 How can I help you today? Please choose a question from below:
            </div>

            <div className="flex flex-col gap-2">
              {chatbotData.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedQuestion(selectedQuestion === index ? null : index)}
                  className={`text-left p-3 rounded-xl text-sm transition-all border ${selectedQuestion === index
                      ? "bg-blue-50 border-blue-200 text-blue-700 font-medium"
                      : "bg-white border-gray-100 text-gray-600 hover:border-blue-200 hover:bg-blue-50/50 hover:shadow-sm"
                    }`}
                >
                  {item.question}
                </button>
              ))}
            </div>

            {selectedQuestion !== null && (
              <div className="bg-blue-600 text-white p-3 rounded-2xl rounded-tr-none self-end shadow-md max-w-[85%] text-sm animate-in fade-in zoom-in-95 duration-200">
                {chatbotData[selectedQuestion].answer}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-3 border-t border-gray-100 bg-white">
            <p className="text-[10px] text-center text-gray-400">
              Powered by SmartFasal Copilot
            </p>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 ${isOpen ? "bg-red-500 rotate-90" : "bg-blue-600"
          }`}
      >
        {isOpen ? (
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
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        ) : (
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
        )}
      </button>
    </div>
  );
}
