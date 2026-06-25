/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Sun, 
  Moon, 
  Menu, 
  Search, 
  User, 
  LogOut, 
  CheckCheck,
  CalendarDays,
  Clock
} from 'lucide-react';
import { AlertNotification } from '../types';

interface NavbarProps {
  setIsOpen: (isOpen: boolean) => void;
  darkMode: boolean;
  setDarkMode: (mode: boolean) => void;
  notifications: AlertNotification[];
  markNotificationsAsRead: () => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  currentUser: {
    username: string;
    fullName: string;
    roleName: string;
    initials: string;
  } | null;
  handleLogout: () => void;
}

export default function Navbar({
  setIsOpen,
  darkMode,
  setDarkMode,
  notifications,
  markNotificationsAsRead,
  searchTerm,
  setSearchTerm,
  currentUser,
  handleLogout
}: NavbarProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Format Khmer Date
  const formatKhmerDate = (date: Date) => {
    const days = ['អាទិត្យ', 'ច័ន្ទ', 'អង្គារ', 'ពុធ', 'ព្រហស្បតិ៍', 'សុក្រ', 'សៅរ៍'];
    const months = [
      'មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 
      'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'
    ];
    
    const dayName = days[date.getDay()];
    const day = date.getDate();
    const monthName = months[date.getMonth()];
    const year = date.getFullYear() + 544; // Buddhist Era or Western Year. Let's write Western Year standard
    
    return `${dayName}, ទី${day} ${monthName} ${date.getFullYear()}`;
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour12: false });
  };

  return (
    <header className="sticky top-0 z-30 h-20 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between px-4 sm:px-6 shadow-sm transition-colors duration-200">
      {/* Left side: Hamburger button + Search bar */}
      <div className="flex items-center gap-4 flex-1">
        <button
          id="hamburger-btn"
          onClick={() => setIsOpen(true)}
          className="lg:hidden p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Search Input Box */}
        <div className="relative max-w-xs sm:max-w-md w-full hidden md:block">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
            <Search className="w-4.5 h-4.5" />
          </span>
          <input
            id="navbar-search"
            type="text"
            placeholder="ស្វែងរកអ្វីមួយនៅទីនេះ..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-800/50 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm pl-10 pr-4 py-2.5 rounded-xl border border-slate-200/60 dark:border-slate-700/60 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
        </div>
      </div>

      {/* Right side: Live Date/Clock + Alerts Dropdown + Theme Switcher + Admin Profile */}
      <div className="flex items-center gap-2 sm:gap-4.5">
        {/* Live Clock Panel */}
        <div className="hidden lg:flex flex-col items-end text-slate-600 dark:text-slate-400 font-sans text-xs">
          <div className="flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
            <CalendarDays className="w-3.5 h-3.5 text-emerald-500" />
            <span>{formatKhmerDate(currentTime)}</span>
          </div>
          <div className="flex items-center gap-1 mt-0.5 text-[11px] font-mono font-semibold">
            <Clock className="w-3 h-3 text-slate-400" />
            <span>ម៉ោង {formatTime(currentTime)}</span>
          </div>
        </div>

        {/* Theme Switcher Toggle Button */}
        <button
          id="theme-toggle-btn"
          onClick={() => setDarkMode(!darkMode)}
          className="p-2.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
          title={darkMode ? 'ប្ដូរទៅពន្លឺភ្លឺ' : 'ប្ដូរទៅពន្លឺងងឹត'}
        >
          {darkMode ? (
            <Sun className="w-5 h-5 text-amber-500 animate-pulse" />
          ) : (
            <Moon className="w-5 h-5 text-slate-600" />
          )}
        </button>

        {/* Notifications Dropdown Toggle */}
        <div className="relative">
          <button
            id="noti-dropdown-btn"
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors relative cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-4.5 h-4.5 bg-rose-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center animate-bounce ring-2 ring-white dark:ring-slate-900">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <>
              {/* Back-drop overlay to close dropdown */}
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setShowNotifications(false)} 
              />
              
              <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-black/40 border border-slate-100 dark:border-slate-700/60 p-4 z-20 animate-in fade-in slide-in-from-top-3 duration-200">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700/60 pb-3 mb-3">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-sm flex items-center gap-1.5 font-sans">
                    <Bell className="w-4 h-4 text-emerald-500" /> ការជូនដំណឹងទាំងឡាយ
                  </h3>
                  {unreadCount > 0 && (
                    <button
                      id="mark-read-btn"
                      onClick={() => {
                        markNotificationsAsRead();
                        setShowNotifications(false);
                      }}
                      className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 font-sans font-medium cursor-pointer"
                    >
                      <CheckCheck className="w-3.5 h-3.5" /> អានទាំងអស់
                    </button>
                  )}
                </div>

                <div className="space-y-2 max-h-76 overflow-y-auto pr-1">
                  {notifications.length === 0 ? (
                    <div className="py-8 text-center text-slate-400 dark:text-slate-500 text-xs font-sans">
                      គ្មានការជូនដំណឹងថ្មីទេ
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-3 rounded-xl border text-xs transition-colors duration-200 ${
                          !n.read 
                            ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-100/60 dark:border-emerald-900/40' 
                            : 'bg-slate-50/40 dark:bg-slate-800/10 border-slate-100 dark:border-transparent'
                        }`}
                      >
                        <div className="flex justify-between items-start gap-1">
                          <span className={`font-semibold font-sans ${
                            n.type === 'danger' ? 'text-rose-600 dark:text-rose-400' :
                            n.type === 'warning' ? 'text-amber-600 dark:text-amber-400' :
                            n.type === 'success' ? 'text-emerald-600 dark:text-emerald-400' :
                            'text-sky-600 dark:text-sky-400'
                          }`}>
                            {n.title}
                          </span>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-sans">{n.time}</span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed font-sans text-[11.5px]">{n.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Vertical line separator */}
        <div className="w-px h-8 bg-slate-100 dark:bg-slate-800 hidden sm:block" />

        {/* User Card Profile info */}
        <div className="flex items-center gap-2.5">
          <div className="w-9.5 h-9.5 bg-emerald-100 border border-emerald-200 dark:bg-emerald-900/30 dark:border-emerald-800/50 text-emerald-700 dark:text-emerald-400 font-bold rounded-full flex items-center justify-center font-sans text-xs shadow-inner">
            {currentUser ? currentUser.initials : 'តរ'}
          </div>
          <div className="hidden sm:flex flex-col text-left font-sans mr-1">
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
              {currentUser ? currentUser.fullName : 'តេជោ រោងចក្រ'}
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium font-sans">
              {currentUser ? currentUser.roleName : 'ភ្ញៀវ'}
            </span>
          </div>

          {/* Quick Logout Icon Button */}
          <button
            id="navbar-logout-btn"
            onClick={handleLogout}
            className="p-2 bg-rose-50 dark:bg-rose-950/20 text-rose-600 hover:text-rose-700 hover:bg-rose-100 dark:text-rose-450 dark:hover:bg-rose-900/30 dark:hover:text-rose-400 rounded-xl transition-all cursor-pointer"
            title="ចាកចេញពីប្រព័ន្ធ (Logout)"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
