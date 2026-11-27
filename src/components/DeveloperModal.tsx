import React from 'react';
import { X, Facebook, MessageCircle, Twitter, Linkedin, Globe, Code2, Award, Sparkles } from 'lucide-react';

interface DeveloperModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DeveloperModal: React.FC<DeveloperModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md overflow-hidden bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-purple-200 dark:border-gray-800">
        {/* Header gradient banner */}
        <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 p-6 text-white text-center relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="relative w-24 h-24 mx-auto mb-3 rounded-full overflow-hidden border-4 border-white shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" 
              alt="Developer" 
              className="w-full h-full object-cover animate-pulse"
            />
          </div>

          <div className="inline-flex items-center gap-1 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-medium mb-1">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-spin" />
            <span>লিড সফটওয়্যার ইঞ্জিনিয়ার</span>
          </div>

          <h2 className="text-2xl font-bold animate-bounce">সঞ্জয় দেবনাথ (সৌরভ)</h2>
          <p className="text-purple-100 text-xs mt-0.5">ফুলস্ট্যাক ডেভেলপার ও টেকনোলজি কনসালট্যান্ট</p>
        </div>

        {/* Body content */}
        <div className="p-6 space-y-4">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-300 text-xs leading-relaxed">
              বাগীশিক উ.মা সংসদের এই হাই-পারফরম্যান্স ওয়েব অ্যাপ্লিকেশনটি ডিজাইন ও ডেভেলপ করেছেন। আধুনিক প্রযুক্তি ও সুন্দর ইউআই-এর সমন্বয়ে এটি নির্মিত।
            </p>
          </div>

          {/* Social / Contact Grid Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 transition group"
            >
              <div className="p-2 bg-blue-600 text-white rounded-lg shadow group-hover:scale-110 transition">
                <Facebook className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold">ফেসবুক</span>
            </a>

            <a
              href="https://whatsapp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 transition group"
            >
              <div className="p-2 bg-emerald-600 text-white rounded-lg shadow group-hover:scale-110 transition">
                <MessageCircle className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold">হোয়াটসঅ্যাপ</span>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl bg-sky-50 dark:bg-sky-950/30 hover:bg-sky-100 dark:hover:bg-sky-900/50 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300 transition group"
            >
              <div className="p-2 bg-sky-600 text-white rounded-lg shadow group-hover:scale-110 transition">
                <Linkedin className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold">লিংকডইন</span>
            </a>

            <a
              href="https://portfolio.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl bg-purple-50 dark:bg-purple-950/30 hover:bg-purple-100 dark:hover:bg-purple-900/50 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 transition group"
            >
              <div className="p-2 bg-purple-600 text-white rounded-lg shadow group-hover:scale-110 transition">
                <Globe className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold">পোর্টফোলিও</span>
            </a>
          </div>
        </div>

        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 text-center border-t border-gray-100 dark:border-gray-800">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-medium rounded-xl transition text-sm"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
};
