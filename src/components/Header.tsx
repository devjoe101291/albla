import React, { useState } from 'react';
import { ScreenType } from '../types';

interface HeaderProps {
  onSearchSubmit: (query: string) => void;
  onNavigate: (screen: ScreenType) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onSearchSubmit,
  onNavigate,
  isDarkMode,
  onToggleDarkMode,
  onOpenMobileMenu,
}) => {
  const [searchValue, setSearchValue] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchValue.trim()) {
      onSearchSubmit(searchValue.trim());
      onNavigate('coach');
      setSearchValue('');
    }
  };

  const notifications = [
    { id: '1', title: 'RCFE License Audit Passed', desc: 'Title 22 Physical Plant check scored 98%', time: '10m ago', unread: true },
    { id: '2', title: 'New Student Enrolled', desc: 'Sarah Jenkins registered for Administrator Training', time: '1h ago', unread: true },
    { id: '3', title: 'AI Knowledge Base Updated', desc: 'CDSS CCLD 2026 Emergency Preparedness Standards added', time: '3h ago', unread: false },
  ];

  return (
    <header className="sticky top-0 z-40 w-full flex justify-between items-center px-4 md:px-8 h-20 border-b border-slate-200 bg-white shadow-xs">
      <div className="flex items-center gap-4 flex-1">
        {/* Mobile menu toggle */}
        <button
          onClick={onOpenMobileMenu}
          className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
          aria-label="Open navigation menu"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>

        <div>
          <h2 className="text-lg font-bold text-slate-800 font-headline">AI Coaching & Licensing Dashboard</h2>
          <p className="text-xs text-slate-500">Guided by Professor Lawrence • California CDSS Active</p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full max-w-xs hidden xl:block ml-4">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
            search
          </span>
          <input
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search regulations or ask AI..."
            className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-full text-xs text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:bg-white transition-all placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* AI Online Status Badge */}
        <div className="hidden sm:flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold border border-blue-200">
          <span className="w-2 h-2 rounded-full bg-blue-600 ai-pulse"></span>
          AI Online
        </div>

        {/* Sensors Icon */}
        <button
          title="AI Platform Telemetry & Live Monitor"
          className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors"
        >
          <span className="material-symbols-outlined text-xl">sensors</span>
        </button>

        {/* Notifications Button */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            title="Notifications"
            className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors relative"
          >
            <span className="material-symbols-outlined text-xl">notifications</span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 py-3 z-50 animate-fade-in-up">
              <div className="px-4 py-2 border-b border-slate-100 flex justify-between items-center">
                <h4 className="font-bold text-sm text-slate-800">Notifications</h4>
                <span className="text-xs text-blue-600 font-medium cursor-pointer hover:underline">
                  Mark all read
                </span>
              </div>
              <div className="max-h-64 overflow-y-auto divide-y divide-slate-100">
                {notifications.map((n) => (
                  <div key={n.id} className="p-3 hover:bg-slate-50 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-slate-800">{n.title}</p>
                      <span className="text-[10px] text-slate-400">{n.time}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{n.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={onToggleDarkMode}
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors hidden sm:block"
        >
          <span className="material-symbols-outlined text-xl">
            {isDarkMode ? 'light_mode' : 'dark_mode'}
          </span>
        </button>

        {/* User Profile Info & Avatar */}
        <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">John</p>
            <p className="text-[10px] text-emerald-600 font-bold uppercase">Online</p>
          </div>
          <div
            onClick={() => onNavigate('settings')}
            className="h-9 w-9 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-xs cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all"
            title="John - Assisted Living Business Creator"
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuASN42Fwb5pXxDVSv5VIEi8nRcnf5o4kScQ6XrLKBrq7XEHZrda3Amddr-A0K76YWokUH3dCqFw2ST7sQ5ihFa7HqG8Hb8ACVexnOrcxjoacomYxa6uhn1kgA0aC28DTIwCNLZQVrkSWY302BI056z06-IOZRXpVOByoJrshsAsnR24WKKk-g1ojWkua4JuYGdAv0YmG6x34FmJrpSgOp117Me-zouObL07SqQfOLxgAgB4vM7SvNOYGA"
              alt="John's Profile Picture"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
