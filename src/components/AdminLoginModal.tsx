import React, { useState } from 'react';
import { X, Lock, Phone, KeyRound, AlertCircle, ShieldCheck } from 'lucide-react';
import { AdminUser } from '../types';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  admins: AdminUser[];
  onLoginSuccess: (admin: AdminUser) => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  admins,
  onLoginSuccess,
}) => {
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const found = admins.find(a => a.phone.trim() === phone.trim() && a.pin.trim() === pin.trim());
    if (found) {
      onLoginSuccess(found);
      setPhone('');
      setPin('');
      onClose();
    } else {
      setError('ভুল ফোন নম্বর বা পিন কোড! অনুগ্রহ করে সঠিক তথ্য দিন।');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md overflow-hidden bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-orange-200 dark:border-gray-800">
        <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 p-6 text-white text-center relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-16 h-16 mx-auto mb-3 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md shadow-inner">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold">এডমিন লগইন প্যানেল</h2>
          <p className="text-orange-100 text-xs mt-1">বাগীশিক উ.মা সংসদ প্রশাসন ও নিয়ন্ত্রণ</p>
        </div>

        <form onSubmit={handleLogin} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl text-red-600 dark:text-red-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
              মোবাইল নম্বর
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                <Phone className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="যেমন: 01700000000"
                className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>
            <p className="text-[10px] text-gray-400 mt-1">ডেমো এডমিন: 01700000000 (পিন: 12345)</p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
              সিক্রেট পিন / পাসওয়ার্ড
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                <KeyRound className="w-4 h-4" />
              </span>
              <input
                type="password"
                value={pin}
                onChange={e => setPin(e.target.value)}
                placeholder="আপনার পাসওয়ার্ড দিন"
                className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>
            <p className="text-[10px] text-gray-400 mt-1">ডেমো সাব-এডমিন: 01800000000 (পিন: 54321)</p>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-semibold rounded-xl shadow-lg transition transform active:scale-95 text-sm"
            >
              লগইন করুন
            </button>
          </div>
        </form>

        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 text-center border-t border-gray-100 dark:border-gray-800">
          <button
            onClick={onClose}
            className="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
          >
            বাতিল করুন
          </button>
        </div>
      </div>
    </div>
  );
};
