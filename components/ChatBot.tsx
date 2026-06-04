
import React, { useState, useRef, useEffect } from 'react';
import { sendMessageToGemini } from '../services/geminiService';

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue;
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInputValue('');
    setIsLoading(true);

    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    const responseText = await sendMessageToGemini(userMessage, history);
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-10 right-10 z-50 text-left">
      {/* Tooltip / Highlight */}
      {!isOpen && (
        <div className="absolute -top-16 right-4 bg-white shadow-xl border-2 border-[#0F766E] rounded-none px-6 py-2 animate-bounce whitespace-nowrap">
          <p className="text-[#0F766E] font-black text-xs uppercase tracking-widest flex items-center">
            Assist Available <span className="ml-2">👋</span>
          </p>
          <div className="absolute -bottom-2.5 right-6 w-4 h-4 bg-white border-r-2 border-b-2 border-[#0F766E] transform rotate-45"></div>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white w-96 h-[500px] shadow-2xl border border-slate-200 rounded-none flex flex-col mb-4 overflow-hidden transform transition-all animate-fadeIn">
          <div className="bg-[#0F766E] p-4 text-white flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <span className="font-black uppercase tracking-widest text-[10px]">MedScope Assistant</span>
              <span className="font-black uppercase tracking-widest text-[9px] border-l border-white/30 pl-3">Clinical AI</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:rotate-90 transition-transform">
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50">
            {messages.length === 0 && (
              <div className="text-left text-slate-300 mt-10 space-y-4">
                <div className="text-[#0F766E] opacity-20 text-4xl">
                   <i className="fa-solid fa-staff-snake"></i>
                </div>
                <p className="text-xs font-bold uppercase tracking-widest leading-relaxed">Intelligence System Online. How can I assist your diagnostic process today, Doctor?</p>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-none text-xs font-bold leading-relaxed tracking-wide ${
                  m.role === 'user' 
                    ? 'bg-[#0F766E] text-white' 
                    : 'bg-white text-slate-700 shadow-sm border border-slate-100'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-none shadow-sm border border-slate-100 flex space-x-2">
                  <div className="w-1.5 h-1.5 bg-[#0F766E] animate-pulse"></div>
                  <div className="w-1.5 h-1.5 bg-[#0F766E] animate-pulse [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-[#0F766E] animate-pulse [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-slate-100 bg-white">
            <div className="flex border border-slate-200">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="INPUT QUERY..."
                className="flex-1 bg-white px-6 py-4 text-xs font-bold tracking-widest focus:outline-none uppercase"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="bg-slate-900 text-white px-6 flex items-center justify-center hover:bg-[#0F766E] transition-colors disabled:opacity-50"
              >
                <i className="fa-solid fa-paper-plane text-sm"></i>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="group relative focus:outline-none transition-transform hover:scale-110 active:scale-95 flex items-center justify-center"
      >
        <div className="w-16 h-16 bg-[#0F766E] text-white flex items-center justify-center shadow-xl border-b-4 border-slate-900/10 transition-all">
          <i className={`fa-solid ${isOpen ? 'fa-minus' : 'fa-robot'} text-2xl`}></i>
        </div>
      </button>

      <style>{`
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
};

export default ChatBot;
