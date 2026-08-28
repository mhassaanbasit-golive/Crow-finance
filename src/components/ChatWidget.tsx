import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, MessageSquare } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [showHiPopup, setShowHiPopup] = useState(true);
  const [screen, setScreen] = useState<"welcome" | "form" | "chat" | "survey">("welcome");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello. I am the Crow Finance and Realty capital advisor. How may I assist you with your commercial real estate debt, equity, or mineral asset goals?",
    },
  ]);
  
  // Native Form State
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState({ name: "", email: "", phone: "" });

  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [surveyRating, setSurveyRating] = useState<string>("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleStartConversation = () => {
    setScreen("form");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = { name: "", email: "", phone: "" };

    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
      valid = false;
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
      valid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
      valid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
      valid = false;
    } else if (formData.phone.replace(/\D/g, "").length < 10) {
      newErrors.phone = "Please enter a valid 10-digit phone number.";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setScreen("chat");
    }
  };

  // Play a very subtle notification-like audio pop
  const playPopSound = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(600, audioCtx.currentTime); // high pitched pop
      osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.08);
      
      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.08);
    } catch (e) {
      // Audio context might be blocked by browser policy, ignore
    }
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isTyping) return;

    const userMsg: Message = { role: "user", content: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);
    playPopSound();

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg],
        }),
      });

      const data = await response.json();
      
      // Artificial delay to make response humanized and let typing indicator show
      setTimeout(() => {
        setIsTyping(false);
        if (data.response) {
          setMessages((prev) => [...prev, { role: "assistant", content: data.response }]);
          playPopSound();
        } else {
          setMessages((prev) => [
            ...prev,
            { role: "assistant", content: "I am currently offline. Please reach our capital advisory desk at 214-445-6003." },
          ]);
        }
      }, 900);
    } catch (err) {
      console.error(err);
      setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: "Our regional connection has been interrupted. Please call us at 214-445-6003 for direct inquiries." },
        ]);
      }, 900);
    }
  };

  const handleQuickAsk = (question: string) => {
    handleSendMessage(question);
  };

  const handleClose = () => {
    if (screen === "chat") {
      setScreen("survey");
    } else {
      setIsOpen(false);
      // Reset flow next time
      setTimeout(() => {
        setScreen("welcome");
        setMessages([
          {
            role: "assistant",
            content: "Hello. I am the Crow Finance and Realty capital advisor. How may I assist you with your commercial real estate debt, equity, or mineral asset goals?",
          },
        ]);
        setFormData({ name: "", email: "", phone: "" });
        setErrors({ name: "", email: "", phone: "" });
      }, 400);
    }
  };

  const handleSurveySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOpen(false);
    // Reset state
    setTimeout(() => {
      setScreen("welcome");
      setMessages([
        {
          role: "assistant",
          content: "Hello. I am the Crow Finance and Realty capital advisor. How may I assist you with your commercial real estate debt, equity, or mineral asset goals?",
        },
      ]);
      setSurveyRating("");
      setFormData({ name: "", email: "", phone: "" });
      setErrors({ name: "", email: "", phone: "" });
    }, 400);
  };

  return (
    <>
      {/* "Hi!" speech bubble popup above the AI trigger button */}
      <AnimatePresence>
        {!isOpen && showHiPopup && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            transition={{ delay: 1.2, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="fixed bottom-18 right-6 bg-white text-black border border-gray-100 shadow-[0_8px_32px_rgba(0,0,0,0.08)] px-4 py-2 rounded-[16px] z-[50] font-sans text-[11px] font-semibold flex items-center gap-2 select-none"
          >
            {/* Tiny pulsing indicator */}
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F97316] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F97316]"></span>
            </span>
            <span>Hi!</span>
            {/* Tiny close button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowHiPopup(false);
              }}
              className="ml-1 text-gray-400 hover:text-black transition-colors cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
            {/* Downward triangle/arrow for tooltip */}
            <div className="absolute bottom-[-6px] right-8 w-3 h-3 bg-white border-r border-b border-gray-100 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>
 
      {/* 10. AI Chat Trigger Button - Outer Pill */}
      <button
        id="ai-chat-trigger"
        onClick={() => {
          setIsOpen(true);
          setShowHiPopup(false);
        }}
        className="fixed bottom-6 right-6 flex items-center justify-center gap-2 bg-white text-black shadow-[0_4px_12px_rgba(0,0,0,0.12)] rounded-full w-[125px] h-[36px] hover:scale-105 transition-transform duration-300 ease-out cursor-pointer z-[50] border border-gray-100 font-sans"
      >
        <MessageSquare className="w-3.5 h-3.5 text-black" />
        <span className="text-[11px] font-semibold tracking-wide text-neutral-800">AI Advisor</span>
      </button>

      {/* Fullscreen Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="ai-chat-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-white/95 backdrop-blur-[20px] z-[9999] flex flex-col justify-between overflow-hidden"
          >
            {/* Top Header */}
            <div className="relative border-b border-gray-100/60 shrink-0">
              <div className="text-center py-[40px] px-6 select-none">
                <span className="font-sans text-sm font-semibold tracking-[0.25em] text-black">
                  CROW FINANCE AND REALTY
                </span>
              </div>
              
              {/* Top Close Button */}
              <button
                onClick={handleClose}
                className="absolute right-8 top-[36px] p-2 hover:bg-black/5 rounded-full transition-colors duration-200 cursor-pointer text-black"
                aria-label="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Screens Container */}
            <div className="flex-1 overflow-y-auto px-6 max-w-2xl mx-auto w-full py-8 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {/* WELCOME SCREEN */}
                {screen === "welcome" && (
                  <motion.div
                    key="welcome-screen"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="text-center space-y-8"
                  >
                    <div className="space-y-4">
                      <h2 className="font-display text-4xl font-medium text-black">
                        Welcome!
                      </h2>
                      <p className="font-sans text-base text-gray-500 max-w-sm mx-auto">
                        Text us
                      </p>
                    </div>

                    <button
                      onClick={handleStartConversation}
                      className="inline-flex items-center justify-center bg-black text-white px-8 py-3.5 text-sm font-medium tracking-wider rounded-full hover:bg-neutral-900 transition-colors duration-300 cursor-pointer font-sans"
                    >
                      START CONVERSATION
                    </button>
                  </motion.div>
                )}

                {/* FORM SCREEN */}
                {screen === "form" && (
                  <motion.div
                    key="form-screen"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6 w-full"
                  >
                    <div className="text-center space-y-2">
                      <h3 className="font-display text-2xl font-medium text-black">
                        Please enter your details
                      </h3>
                    </div>

                    <form
                      onSubmit={handleDetailsSubmit}
                      className="space-y-4 max-w-md mx-auto"
                    >
                      <div className="space-y-1">
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Your Name"
                          className="w-full bg-gray-50 text-black border border-gray-100 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-black transition-colors font-sans"
                        />
                        {errors.name && (
                          <p className="text-red-500 text-xs px-4 mt-1 font-sans">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="Email Address"
                          className="w-full bg-gray-50 text-black border border-gray-100 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-black transition-colors font-sans"
                        />
                        {errors.email && (
                          <p className="text-red-500 text-xs px-4 mt-1 font-sans">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="Phone Number"
                          className="w-full bg-gray-50 text-black border border-gray-100 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-black transition-colors font-sans"
                        />
                        {errors.phone && (
                          <p className="text-red-500 text-xs px-4 mt-1 font-sans">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-black text-white py-3.5 text-sm font-medium tracking-wider rounded-full hover:bg-neutral-900 transition-colors duration-300 cursor-pointer mt-4 font-sans"
                      >
                        SUBMIT DETAILS
                      </button>
                    </form>
                  </motion.div>
                )}

                {/* CHAT SCREEN */}
                {screen === "chat" && (
                  <motion.div
                    key="chat-screen"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col h-[55vh] w-full"
                  >
                    {/* Chat Messages */}
                    <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-none py-4">
                      {messages.map((msg, idx) => (
                        <div
                          key={idx}
                          className={`flex ${
                            msg.role === "user" ? "justify-end" : "justify-start"
                          }`}
                        >
                          <div
                            className={`max-w-[80%] rounded-2xl px-5 py-3 text-sm font-sans ${
                              msg.role === "user"
                                ? "bg-[#F97316] text-white rounded-br-none"
                                : "bg-white text-black border border-gray-100 rounded-bl-none shadow-sm"
                            }`}
                          >
                            <p className="leading-relaxed">{msg.content}</p>
                          </div>
                        </div>
                      ))}

                      {isTyping && (
                        <div className="flex justify-start">
                          <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-bl-none px-5 py-3.5 text-black">
                            <div className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 bg-neutral-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                              <span className="w-1.5 h-1.5 bg-neutral-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                              <span className="w-1.5 h-1.5 bg-neutral-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                            </div>
                          </div>
                        </div>
                      )}
                      <div ref={chatEndRef} />
                    </div>

                    {/* Quick Ask Buttons */}
                    <div className="py-3 border-t border-gray-100 flex flex-wrap gap-2 shrink-0">
                      <button
                        onClick={() => handleQuickAsk("What services do you offer?")}
                        className="bg-gray-50 text-black border border-gray-200 hover:border-black rounded-full px-4 py-1.5 text-xs font-sans tracking-wide hover:bg-neutral-100 transition-all cursor-pointer"
                      >
                        What services do you offer?
                      </button>
                      <button
                        onClick={() => handleQuickAsk("Top Transactions")}
                        className="bg-gray-50 text-black border border-gray-200 hover:border-black rounded-full px-4 py-1.5 text-xs font-sans tracking-wide hover:bg-neutral-100 transition-all cursor-pointer"
                      >
                        Top Transactions
                      </button>
                      <button
                        onClick={() => handleQuickAsk("Schedule a tour")}
                        className="bg-gray-50 text-black border border-gray-200 hover:border-black rounded-full px-4 py-1.5 text-xs font-sans tracking-wide hover:bg-neutral-100 transition-all cursor-pointer"
                      >
                        Schedule a tour
                      </button>
                    </div>

                    {/* Chat Input */}
                    <div className="flex items-center gap-2 border-t border-gray-100 pt-3 shrink-0">
                      <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && inputValue.trim()) {
                            handleSendMessage(inputValue);
                          }
                        }}
                        placeholder="Write a message..."
                        className="flex-1 bg-gray-50 text-black border border-gray-100 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-black transition-colors font-sans"
                      />
                      <button
                        onClick={() => handleSendMessage(inputValue)}
                        disabled={!inputValue.trim() || isTyping}
                        className="bg-black text-white p-3 rounded-full hover:bg-neutral-900 transition-colors cursor-pointer disabled:bg-gray-200 disabled:cursor-not-allowed"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* SURVEY SCREEN */}
                {screen === "survey" && (
                  <motion.div
                    key="survey-screen"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6 max-w-md mx-auto w-full"
                  >
                    <div className="text-center space-y-2">
                      <h3 className="font-display text-2xl font-medium text-black">
                        You have closed the chat
                      </h3>
                      <p className="font-sans text-sm text-gray-500">
                        Help us improve our capital advisor experience by sharing your feedback.
                      </p>
                    </div>

                    <form onSubmit={handleSurveySubmit} className="space-y-6">
                      <div className="space-y-3">
                        <label className="block text-sm font-sans font-medium text-black text-center">
                          How was your interaction?
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { value: "excellent", label: "Excellent" },
                            { value: "helpful", label: "Helpful" },
                            { value: "neutral", label: "Satisfactory" },
                            { value: "unsatisfactory", label: "Unsatisfactory" },
                          ].map((item) => (
                            <label
                              key={item.value}
                              className={`flex items-center justify-between border rounded-full px-5 py-3 cursor-pointer transition-all ${
                                surveyRating === item.value
                                  ? "border-black bg-black text-white"
                                  : "border-gray-200 bg-gray-50 text-black hover:border-gray-400"
                              }`}
                            >
                              <span className="text-sm font-sans">{item.label}</span>
                              <input
                                type="radio"
                                name="rating"
                                value={item.value}
                                checked={surveyRating === item.value}
                                onChange={() => setSurveyRating(item.value)}
                                className="sr-only"
                              />
                            </label>
                          ))}
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={!surveyRating}
                        className="w-full bg-black text-white py-3.5 text-sm font-medium tracking-wider rounded-full hover:bg-neutral-900 transition-colors duration-300 cursor-pointer disabled:bg-gray-300 disabled:cursor-not-allowed font-sans"
                      >
                        FINISH
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-gray-100 shrink-0" style={{ padding: "12px", textAlign: "center" }}>
              <a
                href="https://getgolive.io"
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans hover:underline block"
                style={{ fontSize: "12px", color: "#888888", textAlign: "center" }}
              >
                Powered by getGoLive.io
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
