
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Message, UserLocation, GroundingSource } from './types';
import { getFarmingAdvice } from './services/geminiService';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import WeatherWidget from './components/WeatherWidget';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I am AgroPulse AI. How can I help you with your farm today? I can check market prices, weather conditions, or provide pest control advice.',
      timestamp: Date.now(),
    },
  ]);
  const [location, setLocation] = useState<UserLocation | undefined>();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => console.error("Location error:", error)
      );
    }
  }, []);

  const handleSendMessage = async (text: string) => {
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const { text: responseText, sources } = await getFarmingAdvice(text, messages, location);
      
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseText,
        timestamp: Date.now(),
        sources: sources,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (error) {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'm having trouble connecting to the network. Please check your internet and try again.",
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: Date.now().toString(),
        role: 'assistant',
        content: 'Chat cleared. How can I help you now?',
        timestamp: Date.now(),
      },
    ]);
  };

  return (
    <div className="flex h-screen bg-stone-50 overflow-hidden">
      {/* Mobile Sidebar Toggle */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="md:hidden fixed top-4 left-4 z-50 bg-emerald-600 text-white p-2 rounded-lg shadow-lg"
      >
        <i className={`fas ${isSidebarOpen ? 'fa-times' : 'fa-bars'}`}></i>
      </button>

      {/* Sidebar - Persistent on Desktop */}
      <div className={`
        fixed md:relative z-40 h-full transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <Sidebar onClearChat={clearChat} />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full relative">
        {/* Header/Top Bar */}
        <header className="bg-white border-b border-stone-200 p-4 flex justify-between items-center shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white">
              <i className="fas fa-leaf text-xl"></i>
            </div>
            <div>
              <h1 className="font-bold text-lg text-emerald-900 leading-none">AgroPulse AI</h1>
              <span className="text-xs text-stone-500">Intelligent Farm Assistant</span>
            </div>
          </div>
          
          <div className="hidden sm:block">
            <WeatherWidget location={location} />
          </div>
        </header>

        {/* Chat Component */}
        <div className="flex-1 overflow-hidden">
          <ChatInterface 
            messages={messages} 
            onSendMessage={handleSendMessage} 
            isLoading={isLoading} 
          />
        </div>
      </main>
    </div>
  );
};

export default App;
