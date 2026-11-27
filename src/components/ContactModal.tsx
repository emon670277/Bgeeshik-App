import React from 'react';
import { X, Facebook, MessageCircle, Phone, Globe, ExternalLink } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md overflow-hidden bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-orange-200 dark:border-gray-800">
        {/* Header gradient banner */}
        <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 p-6 text-white text-center relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-16 h-16 mx-auto mb-3 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md shadow-inner text-2xl font-bold">
            ॐ
          </div>
          <h2 className="text-2xl font-bold">বাগীশিক উ.মা সংসদ</h2>
          <p className="text-orange-100 text-sm mt-1">শ্রীমঙ্গল, মৌলভীবাজার, বাংলাদেশ</p>
        </div>

        {/* Body content with premium animated buttons */}
        <div className="p-6 space-y-4">
          <p className="text-gray-600 dark:text-gray-300 text-center text-sm mb-6">
            আমাদের সাথে যোগাযোগ করতে বা যে কোনো তথ্যের জন্য নিচের মাধ্যমে যুক্ত হোন:
          </p>

          {/* Facebook Button */}
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 transition group shadow-sm hover:scale-[1.02]"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-600 text-white rounded-xl shadow-md group-hover:rotate-6 transition">
                <Facebook className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">অফিসিয়াল ফেসবুক পেজ</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">সর্বশেষ আপডেট ও ছবি দেখুন</p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-blue-500 group-hover:translate-x-1 transition" />
          </a>

          {/* WhatsApp Button */}
          <a
            href="https://whatsapp.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 transition group shadow-sm hover:scale-[1.02]"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-600 text-white rounded-xl shadow-md group-hover:rotate-6 transition">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">হোয়াটসঅ্যাপ গ্রুপ</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">সরাসরি বার্তা পাঠান</p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-emerald-500 group-hover:translate-x-1 transition" />
          </a>

          {/* Call Phone Button */}
          <a
            href="tel:01711223344"
            className="flex items-center justify-between p-4 rounded-2xl bg-orange-50 dark:bg-orange-950/30 hover:bg-orange-100 dark:hover:bg-orange-900/50 border border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-300 transition group shadow-sm hover:scale-[1.02]"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 bg-orange-600 text-white rounded-xl shadow-md group-hover:rotate-6 transition">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">যোগাযোগের হটলাইন</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">+৮৮ ০১৭ ১১২২ ৩৩৪৪</p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-orange-500 group-hover:translate-x-1 transition" />
          </a>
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
