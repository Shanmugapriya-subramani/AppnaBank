"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface Message {
  sender: 'user' | 'sahayak';
  text: string;
  time: string;
}

export const AIAssistant: React.FC = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'sahayak',
      text: "Namaste! I'm Sahayak, your personal banking guide. I can help you understand savings, compare Top 5 Banks, or start a Jan Dhan account. What would you like to explore today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const mockReplies = (query: string): string => {
    const text = query.toLowerCase();
    if (text.includes('fd') || text.includes('fixed deposit') || text.includes('ফিক্সড')) {
      return "A Fixed Deposit (FD) locks your savings for a set time (e.g. 1 year) at higher guaranteed interest rates (up to 7.25% in HDFC bank) than a standard savings account. It is 100% risk-free!";
    }
    if (text.includes('sbi') || text.includes('hdfc') || text.includes('icici') || text.includes('bank') || text.includes('ব্যাঙ্ক')) {
      return "State Bank of India (SBI) offers maximum trust and rural accessibility (2.7% savings interest), while private banks like HDFC and ICICI offer superior digital apps, faster service, and higher interest rates of up to 3.5%.";
    }
    if (text.includes('jan dhan') || text.includes('pmjdy') || text.includes('যোজনা')) {
      return "PM Jan Dhan Yojana (PMJDY) accounts offer a zero-balance facility, a free RuPay debit card, ₹2 lakh accident insurance coverage, and direct benefits transfer (DBT) from govt subsidies!";
    }
    if (text.includes('gullak') || text.includes('balance') || text.includes('সঞ্চয়')) {
      return "Your Gullak Balance is currently growing at a wonderful pace! Automating just ₹10 a day can help you build high savings goals without any stress.";
    }
    return "That's an excellent question! Appna Bank is fully committed to helping you understand finance. You can start small, track with Gullak, and watch your capital grow safely.";
  };

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg: Message = {
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      setIsTyping(false);
      const replyText = mockReplies(text);
      const sahayakMsg: Message = {
        sender: 'sahayak',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, sahayakMsg]);
    }, 1200);
  };

  const suggestionChips = [
    "What is an FD?",
    "SBI vs HDFC",
    "How PMJDY works",
    "Gullak savings tips"
  ];

  return (
    <div className="fixed bottom-10 right-4 z-[100] flex flex-col items-end gap-2">
      {/* Floating Toggle FAB Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative w-16 h-16 bg-secondary text-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgb(0,108,75,0.3)] hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer border-4 border-white/20"
      >
        <span className="material-symbols-outlined text-4xl group-hover:rotate-12 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>
          smart_toy
        </span>

        {/* Unread Alert Glow Badge */}
        <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-secondary-container rounded-full border-2 border-white animate-ping"></span>
        <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-secondary-container rounded-full border-2 border-white"></span>

        <div className="absolute -top-12 right-0 bg-primary text-on-primary px-3 py-1.5 rounded-xl text-xs font-bold shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          {t('askSahayak')}
          <div className="absolute bottom-[-6px] right-6 w-3 h-3 bg-primary rotate-45"></div>
        </div>
      </button>

      {/* Dynamic Messaging Chat Bubble Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[340px] md:w-[400px] h-[600px] max-h-[75vh] bg-white rounded-3xl shadow-2xl border border-outline-variant/50 overflow-hidden flex flex-col transition-all duration-300 animate-fade-up z-50">

          {/* Header */}
          <div className="bg-primary p-5 text-white flex justify-between items-center border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-white">smart_toy</span>
              </div>
              <div>
                <span className="font-bold block text-sm">Appna Sahayak AI</span>
                <span className="text-[10px] text-secondary-container animate-pulse font-bold uppercase tracking-wide">
                  Online • Eco-Friendly Expert
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 rounded-full p-1.5 transition-colors cursor-pointer text-white flex items-center"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          </div>

          {/* Messages Flow Area */}
          <div className="flex-1 min-h-0 p-5 overflow-y-auto bg-surface-container-low/30 flex flex-col gap-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex items-start gap-2.5 max-w-[85%] ${msg.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'
                  }`}
              >
                {msg.sender === 'sahayak' && (
                  <div className="w-8 h-8 rounded-full bg-secondary-container/20 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-secondary text-sm">smart_toy</span>
                  </div>
                )}
                <div className={`p-4 rounded-2xl text-[13px] leading-relaxed shadow-sm ${msg.sender === 'user'
                  ? 'bg-secondary text-white rounded-tr-none'
                  : 'bg-white text-on-surface border border-outline-variant/20 rounded-tl-none'
                  }`}>
                  <p>{msg.text}</p>
                  <span className={`text-[9px] block text-right mt-1.5 ${msg.sender === 'user' ? 'text-white/60' : 'text-on-surface-variant/50'
                    }`}>
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start gap-2.5 max-w-[80%] self-start">
                <div className="w-8 h-8 rounded-full bg-secondary-container/20 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-secondary text-sm">smart_toy</span>
                </div>
                <div className="bg-white border border-outline-variant/20 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-1">
                  <span className="w-2 h-2 bg-secondary/50 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-secondary/50 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-2 h-2 bg-secondary/50 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Suggestions and Message Form Input */}
          <div className="p-4 border-t border-outline-variant/30 bg-white flex flex-col gap-3">
            {/* Horizontal Suggestion Chips */}
            <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
              {suggestionChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(chip)}
                  className="whitespace-nowrap px-3 py-1.5 bg-surface-container-low text-xs font-semibold text-primary hover:bg-secondary-container/30 hover:text-secondary rounded-full transition-colors border border-outline-variant/20 cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input fields */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputText);
              }}
              className="flex gap-2"
            >
              <input
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 bg-surface-container-low border border-outline-variant/40 rounded-xl text-sm focus:border-secondary focus:ring-4 focus:ring-secondary/5 px-4 py-2.5 transition-all outline-none"
                placeholder="Type your question..."
                type="text"
              />
              <button
                type="submit"
                className="bg-primary text-white p-3 rounded-xl flex items-center justify-center hover:bg-primary-container active:scale-95 transition-all shadow-md cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-lg">send</span>
              </button>
            </form>
          </div>

        </div>
      )}
    </div>
  );
};
export default AIAssistant;
