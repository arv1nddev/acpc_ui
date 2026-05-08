import React from 'react';
import { LayoutDashboard, Users, Settings, BarChart2, Bell } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside 
      id="tour-sidebar" 
      className="w-64 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-[#111] flex flex-col hidden md:flex"
    >
      <div className="h-16 flex items-center px-6 border-b border-gray-200 dark:border-gray-800">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
          <span className="text-white font-bold text-lg">A</span>
        </div>
        <span className="font-semibold text-lg">Acme Corp</span>
      </div>
      
      <div className="p-4 flex-1">
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 px-2">Main</div>
        <nav className="space-y-1">
          <a href="#" className="flex items-center px-2 py-2 text-sm font-medium rounded-md bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300">
            <LayoutDashboard className="mr-3 h-5 w-5" />
            Dashboard
          </a>
          <a href="#" className="flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800/50">
            <Users className="mr-3 h-5 w-5" />
            Team
          </a>
          <a href="#" className="flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800/50">
            <BarChart2 className="mr-3 h-5 w-5" />
            Analytics
          </a>
        </nav>
        
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 px-2 mt-8">Settings</div>
        <nav className="space-y-1">
          <a href="#" className="flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800/50">
            <Bell className="mr-3 h-5 w-5" />
            Notifications
          </a>
          <a href="#" className="flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800/50">
            <Settings className="mr-3 h-5 w-5" />
            Preferences
          </a>
        </nav>
      </div>
      
      <div className="p-4 border-t border-gray-200 dark:border-gray-800">
        <div className="flex items-center">
          <img className="h-8 w-8 rounded-full bg-gray-300" src="https://ui-avatars.com/api/?name=John+Doe&background=random" alt="" />
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">John Doe</p>
            <p className="text-xs font-medium text-gray-500">Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
