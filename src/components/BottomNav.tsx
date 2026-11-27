import React from 'react';
import { Home, Users, School, Calendar, Wallet, Shield } from 'lucide-react';
import { AdminUser } from '../types';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentAdmin: AdminUser | null;
  onOpenAdminLogin: () => void;
  onOpenAdminPanel: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  setActiveTab,
  currentAdmin,
  onOpenAdminLogin,
  onOpenAdminPanel,
}) => {
  const navItems = [
    { id: 'home', label: 'হোম', icon: Home },
    { id: 'members', label: 'সদস্যবৃন্দ', icon: Users },
    { id: 'schools', label: 'স্কুলসমূহ', icon: School },
    { id: 'events', label: 'ইভেন্ট', icon: Calendar },
    { id: 'economy', label: 'হিসাব-নিকাশ', icon: Wallet },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg border-t border-orange-100 dark:border-gray-800 shadow-lg pb-safe">
      <div className="max-w-4xl mx-auto px-2 py-2 flex items-center justify-around">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all duration-300 ${
                isActive
                  ? 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/40 scale-105 font-bold shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-300'
              }`}
            >
              <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110' : ''}`} />
              <span className="text-[11px] mt-1">{item.label}</span>
            </button>
          );
        })}

        {/* Admin Tab Button */}
        <button
          onClick={() => {
            if (currentAdmin) {
              onOpenAdminPanel();
            } else {
              onOpenAdminLogin();
            }
          }}
          className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all duration-300 ${
            activeTab === 'admin' || currentAdmin
              ? 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 scale-105 font-bold shadow-sm'
              : 'text-gray-500 dark:text-gray-400 hover:text-red-500'
          }`}
        >
          <Shield className="w-5 h-5" />
          <span className="text-[11px] mt-1">{currentAdmin ? 'এডমিন' : 'লগইন'}</span>
        </button>
      </div>
    </div>
  );
};
