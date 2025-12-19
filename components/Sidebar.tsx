
import React from 'react';

interface SidebarProps {
  onClearChat: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onClearChat }) => {
  return (
    <aside className="w-72 bg-stone-900 text-stone-100 flex flex-col h-full shadow-2xl">
      <div className="p-6">
        <h2 className="text-xl font-bold mb-8 flex items-center">
          <span className="bg-emerald-500 text-white p-1 rounded mr-2">AP</span>
          Dashboard
        </h2>

        <nav className="space-y-4">
          <button className="w-full text-left p-3 rounded-lg bg-emerald-700/30 border border-emerald-500/30 flex items-center space-x-3 text-emerald-400">
            <i className="fas fa-comment-alt"></i>
            <span className="font-medium">AI Advisor</span>
          </button>
          
          <button className="w-full text-left p-3 rounded-lg hover:bg-stone-800 flex items-center space-x-3 text-stone-400">
            <i className="fas fa-chart-line"></i>
            <span>Market Prices</span>
          </button>
          
          <button className="w-full text-left p-3 rounded-lg hover:bg-stone-800 flex items-center space-x-3 text-stone-400">
            <i className="fas fa-cloud-sun-rain"></i>
            <span>Detailed Forecast</span>
          </button>

          <button className="w-full text-left p-3 rounded-lg hover:bg-stone-800 flex items-center space-x-3 text-stone-400">
            <i className="fas fa-book-open"></i>
            <span>Knowledge Base</span>
          </button>
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-stone-800">
        <button 
          onClick={onClearChat}
          className="w-full p-3 rounded-lg border border-stone-700 hover:bg-red-900/20 hover:border-red-500/50 hover:text-red-400 transition-all flex items-center justify-center space-x-2"
        >
          <i className="fas fa-trash-alt"></i>
          <span>Clear Conversations</span>
        </button>
        
        <div className="mt-6 flex items-center space-x-3">
          <img src="https://picsum.photos/40/40" className="w-10 h-10 rounded-full border-2 border-emerald-500" alt="Farmer" />
          <div className="overflow-hidden">
            <p className="text-sm font-semibold truncate">Farmer John</p>
            <p className="text-xs text-stone-500">Verified User</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
