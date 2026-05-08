"use client";

import React, { useState } from 'react';
import { useTourStore } from '@/store/useTourStore';
import { ArrowUpRight, Users, DollarSign, Activity } from 'lucide-react';

export default function MainArea() {
  const { completeInteractiveAction, interactiveActionCompleted } = useTourStore();
  const [loading, setLoading] = useState(false);

  const handleInteractiveAction = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      completeInteractiveAction();
    }, 600);
  };

  return (
    <main className="flex-1 p-8 overflow-y-auto">
      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-bold mb-1">Welcome back, John!</h1>
          <p className="text-gray-600 dark:text-gray-400">Here's what's happening with your projects today.</p>
        </div>

        <div id="tour-interactive-btn" className={`p-6 rounded-2xl border ${interactiveActionCompleted ? 'border-green-200 bg-green-50 dark:border-green-900/50 dark:bg-green-900/10' : 'border-blue-200 bg-blue-50 dark:border-blue-900/50 dark:bg-blue-900/10'} flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-colors`}>
          <div>
            <h3 className="font-semibold text-lg mb-1">Interactive Step Demo</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {interactiveActionCompleted 
                ? "Awesome! The condition is satisfied. You can now click 'Next' in the tour." 
                : "You must click the button on the right to satisfy the tour condition before you can proceed."}
            </p>
          </div>
          <button 
            onClick={handleInteractiveAction}
            disabled={interactiveActionCompleted || loading}
            className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${interactiveActionCompleted ? 'bg-green-600 text-white shadow-md shadow-green-600/20' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20'}`}
          >
            {loading ? "Processing..." : interactiveActionCompleted ? "Action Completed ✓" : "Click to satisfy condition"}
          </button>
        </div>

        <div id="tour-stats" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-[#111] p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">Total Revenue</h3>
              <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                <DollarSign className="w-4 h-4" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">$45,231.89</div>
            <div className="text-sm text-green-600 flex items-center gap-1 font-medium">
              <ArrowUpRight className="w-3 h-3" /> +20.1% from last month
            </div>
          </div>
          
          <div className="bg-white dark:bg-[#111] p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">Active Users</h3>
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">+2,350</div>
            <div className="text-sm text-green-600 flex items-center gap-1 font-medium">
              <ArrowUpRight className="w-3 h-3" /> +180.1% from last month
            </div>
          </div>

          <div className="bg-white dark:bg-[#111] p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">Active Sessions</h3>
              <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
                <Activity className="w-4 h-4" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">+12,234</div>
            <div className="text-sm text-green-600 flex items-center gap-1 font-medium">
              <ArrowUpRight className="w-3 h-3" /> +19% from last month
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
