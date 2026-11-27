import React from 'react';
import { Sun, Moon, PhoneCall, Code, Shield, LogOut, UserCheck } from 'lucide-react';
import { AdminUser } from '../types';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenContact: () => void;
  onOpenDeveloper: () => void;
  onOpenAdminLogin: () => void;
  currentAdmin: AdminUser | null;
  onLogoutAdmin: () => void;
  onOpenAdminPanel: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  setDarkMode,
  onOpenContact,
  onOpenDeveloper,
  onOpenAdminLogin,
  currentAdmin,
  onLogoutAdmin,
  onOpenAdminPanel,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-orange-100 dark:border-gray-800 shadow-sm transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-orange-600 via-amber-500 to-red-600 flex items-center justify-center text-white shadow-lg shadow-orange-500/20 text-2xl font-bold">
            ॐ
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 bg-clip-text text-transparent">
              বাগীশিক উ.মা সংসদ
            </h1>
            <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 font-medium">
              শ্রীমঙ্গল, মৌলভীবাজার • দাপ্তরিক ম্যানেজমেন্ট সিস্টেম
            </p>
          </div>
        </div>

        {/* Top Right 3 Buttons & Admin Status */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Theme Button */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            title="থিম পরিবর্তন করুন"
            className="p-2.5 rounded-xl bg-orange-50 dark:bg-gray-800 text-orange-600 dark:text-amber-400 hover:bg-orange-100 dark:hover:bg-gray-700 transition shadow-sm border border-orange-200/50 dark:border-gray-700"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Contact Button */}
          <button
            onClick={onOpenContact}
            title="যোগাযোগ"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition shadow-sm border border-emerald-200 dark:border-emerald-800 text-xs sm:text-sm font-semibold"
          >
            <PhoneCall className="w-4 h-4" />
            <span className="hidden sm:inline">কন্টাক্ট</span>
          </button>

          {/* Developer Button */}
          <button
            onClick={onOpenDeveloper}
            title="ডেভেলপার"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/50 transition shadow-sm border border-purple-200 dark:border-purple-800 text-xs sm:text-sm font-semibold"
          >
            <Code className="w-4 h-4" />
            <span className="hidden sm:inline">ডেভেলপার</span>
          </button>

          {/* Admin / Sub-admin Button */}
          {currentAdmin ? (
            <div className="flex items-center gap-2">
              <button
                onClick={onOpenAdminPanel}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 text-white hover:from-orange-700 hover:to-amber-700 transition shadow-md text-xs sm:text-sm font-semibold animate-pulse"
              >
                <UserCheck className="w-4 h-4" />
                <span>প্যানেল ({currentAdmin.role === 'master' ? 'মাস্টার' : 'সাব'})</span>
              </button>
              <button
                onClick={onLogoutAdmin}
                title="লগআউট"
                className="p-2 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 hover:bg-red-100 transition border border-red-200 dark:border-red-900"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAdminLogin}
              title="এডমিন লগইন"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 text-white hover:opacity-95 transition shadow-md text-xs sm:text-sm font-semibold"
            >
              <Shield className="w-4 h-4" />
              <span>এডমিন</span>
            </button>
          )}

        </div>

      </div>
    </header>
  );
};
