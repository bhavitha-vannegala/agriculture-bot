
import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';

interface ChatInterfaceProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleSuggestion = (text: string) => {
    if (!isLoading) {
      onSendMessage(text);
    }
  };

  return (
    <div className="flex flex-col h-full bg-stone-50">
      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] md:max-w-[70%] rounded-2xl p-4 shadow-sm ${
              msg.role === 'user' 
              ? 'bg-emerald-600 text-white rounded-tr-none' 
              : 'bg-white border border-stone-200 text-stone-800 rounded-tl-none'
            }`}>
              <div className="text-sm whitespace-pre-wrap leading-relaxed">
                {msg.content}
              </div>
              
              {msg.sources && msg.sources.length > 0 && (
                <div className="mt-4 pt-4 border-t border-stone-100">
                  <p className="text-[10px] uppercase tracking-wider text-stone-400 font-bold mb-2">Sources:</p>
                  <div className="flex flex-wrap gap-2">
                    {msg.sources.map((source, i) => (
                      <a 
                        key={i} 
                        href={source.uri} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-[11px] bg-emerald-50 text-emerald-700 px-2 py-1 rounded-md border border-emerald-100 hover:bg-emerald-100 transition-colors flex items-center"
                      >
                        <i className="fas fa-external-link-alt mr-1 text-[9px]"></i>
                        {source.title.length > 25 ? source.title.substring(0, 25) + '...' : source.title}
                      </a>
                    ))}
                  </div>
                </div>
              )}
              
              <div className={`text-[10px] mt-2 ${msg.role === 'user' ? 'text-emerald-200' : 'text-stone-400'}`}>
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-stone-200 rounded-2xl rounded-tl-none p-4 shadow-sm flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              <span className="text-xs text-stone-500 ml-2">Consulting experts & live data...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Actions (Only visible when no input) */}
      {!input && messages.length < 3 && !isLoading && (
        <div className="px-4 md:px-8 pb-4 flex flex-wrap gap-2 overflow-x-auto">
          {[
            "What's the current price of wheat?",
            "Identify tomato leaf blight",
            "When should I plant soybeans?",
            "Weather alert for my area"
          ].map((suggestion, i) => (
            <button 
              key={i}
              onClick={() => handleSuggestion(suggestion)}
              className="text-xs bg-white border border-stone-200 text-stone-600 px-3 py-2 rounded-full hover:border-emerald-500 hover:text-emerald-600 transition-all shadow-sm whitespace-nowrap"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}

      {/* Input Form */}
      <div className="p-4 md:p-8 pt-0 bg-stone-50">
        <form onSubmit={handleSubmit} className="relative max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about markets, weather, or crop advice..."
            className="w-full bg-white border border-stone-200 rounded-2xl py-4 pl-6 pr-16 shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-stone-800"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className={`absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
              input.trim() && !isLoading 
              ? 'bg-emerald-600 text-white shadow-md hover:bg-emerald-700' 
              : 'bg-stone-100 text-stone-400 cursor-not-allowed'
            }`}
          >
            <i className="fas fa-paper-plane"></i>
          </button>
        </form>
        <p className="text-center text-[10px] text-stone-400 mt-4 uppercase tracking-widest">
          AgroPulse AI uses real-time grounding for agricultural accuracy
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;
