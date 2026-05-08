"use client";

import React, { useState, useEffect } from 'react';
import { useTourStore } from '@/store/useTourStore';

export default function WelcomeModal() {
  const { startTour, setHasSeenWelcome } = useTourStore();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleStart = () => {
    setHasSeenWelcome(true);
    startTour();
  };

  const handleSkip = () => {
    setHasSeenWelcome(true);
    // User skipped from the welcome modal
    useTourStore.getState().skipTour();
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm transition-opacity">
      <div 
        className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-2xl p-8 max-w-md w-full shadow-2xl animate-in fade-in zoom-in-95 duration-300"
        role="dialog"
        aria-labelledby="welcome-title"
        aria-describedby="welcome-desc"
      >
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
          </div>
        </div>
        
        <h2 id="welcome-title" className="text-2xl font-bold text-center mb-2 text-gray-900 dark:text-white">
          Welcome to Acme Corp!
        </h2>
        <p id="welcome-desc" className="text-center text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
          We're excited to have you on board. Let's take a quick tour to show you around the dashboard so you can get started seamlessly.
        </p>
        
        <div className="flex flex-col gap-3">
          <button 
            onClick={handleStart}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            Start the Tour
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
          
          <button 
            onClick={handleSkip}
            className="w-full bg-gray-50 hover:bg-gray-100 dark:bg-gray-800/50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 font-medium py-3 px-4 rounded-xl transition-colors"
          >
            Skip for now
          </button>
        </div>
      </div>
    </div>
  );
}
