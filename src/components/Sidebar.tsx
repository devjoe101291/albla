import React from 'react';
import { ScreenType } from '../types';

interface SidebarProps {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  onOpenUpgrade: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentScreen,
  onNavigate,
  onOpenUpgrade,
}) => {
  return (
    <nav className="hidden md:flex flex-col h-screen w-64 flex-shrink-0 sticky top-0 bg-white border-r border-slate-200 py-6 px-4 z-30">
      {/* Top Logo Container matching //h1[text()='ALBLA']/parent::div/parent::div */}
      <div 
        onClick={() => onNavigate('dashboard')} 
        className="mb-8 px-2 flex items-center gap-3 cursor-pointer group transition-transform active:scale-98"
      >
        <div className="h-9 w-9 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-base shadow-sm">
          AL
        </div>
        <div>
          <h1 className="font-headline text-2xl font-bold tracking-tighter text-blue-600 group-hover:text-blue-700 transition-colors">
            ALBLA
          </h1>
          <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">AI Learning Platform</p>
        </div>
      </div>

      {/* Main Navigation Links */}
      <div className="flex-1 overflow-y-auto space-y-1">
        {/* Dashboard Link matching //a[contains(., 'Dashboard')] */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('dashboard');
          }}
          className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-200 ${
            currentScreen === 'dashboard'
              ? 'bg-blue-50 text-blue-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <span className="material-symbols-outlined text-xl">
            dashboard
          </span>
          Dashboard
        </a>

        {/* Coach Link matching //a[contains(., 'Professor Lawrence AI Coach')] */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('coach');
          }}
          className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-200 ${
            currentScreen === 'coach'
              ? 'bg-blue-50 text-blue-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <span className="material-symbols-outlined text-xl text-blue-600">psychology</span>
          Professor Lawrence AI Coach
          <span className="ml-auto w-2 h-2 rounded-full bg-blue-600 ai-pulse"></span>
        </a>

        {/* Students */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('students');
          }}
          className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-200 ${
            currentScreen === 'students'
              ? 'bg-blue-50 text-blue-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <span className="material-symbols-outlined text-xl">group</span>
          Students
        </a>

        {/* Courses */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('courses');
          }}
          className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-200 ${
            currentScreen === 'courses'
              ? 'bg-blue-50 text-blue-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <span className="material-symbols-outlined text-xl">school</span>
          Courses
        </a>

        {/* AI Knowledge Base */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('knowledge');
          }}
          className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-200 ${
            currentScreen === 'knowledge'
              ? 'bg-blue-50 text-blue-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <span className="material-symbols-outlined text-xl">database</span>
          AI Knowledge Base
        </a>
      </div>

      {/* Bottom Footer Section / Dark Session Card */}
      <div className="mt-auto pt-4 space-y-3">
        <div className="bg-slate-900 rounded-xl p-4 text-white shadow-sm">
          <p className="text-xs text-slate-400 font-medium mb-1">Current Active Session</p>
          <p className="text-sm font-semibold">RCFE Title 22 Licensing</p>
          <div className="w-full bg-slate-700 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-blue-500 h-full w-[65%]"></div>
          </div>
        </div>

        <div className="space-y-1">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('settings');
            }}
            className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
              currentScreen === 'settings'
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <span className="material-symbols-outlined text-lg">settings</span>
            Settings
          </a>

          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('support');
            }}
            className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
              currentScreen === 'support'
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <span className="material-symbols-outlined text-lg">help</span>
            Support
          </a>
        </div>

        <button
          onClick={onOpenUpgrade}
          className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2.5 px-4 font-label text-xs font-bold uppercase tracking-wider shadow-sm transition-all hover:scale-[1.01] active:scale-[0.99]"
        >
          Upgrade to Pro
        </button>
      </div>
    </nav>
  );
};
