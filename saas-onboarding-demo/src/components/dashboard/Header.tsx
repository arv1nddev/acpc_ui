import React from 'react';
import { Search, HelpCircle, Bell } from 'lucide-react';
import { useTourStore } from '@/store/useTourStore';

export default function Header() {
  const { startTour } = useTourStore();

  return (
    <header className="h-16 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-[#111] flex items-center justify-between px-6">
      <div className="flex-1 flex items-center">
        <div 
          id="tour-header-search"
          className="max-w-md w-full relative flex items-center"
        >
          <Search className="absolute left-3 text-gray-400 h-4 w-4" />
          <input 
            type="text" 
            placeholder="Search docs, settings, users (Cmd+K)" 
            className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-[#222] border-none rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button 
          onClick={() => startTour()}
          className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 flex items-center gap-1 bg-blue-50 dark:bg-blue-900/20 px-3 py-1.5 rounded-full transition-colors"
        >
          <HelpCircle className="h-4 w-4" />
          Restart Tour
        </button>
        <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-[#111]"></span>
        </button>
      </div>
    </header>
  );
}
