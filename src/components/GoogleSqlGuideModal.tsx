import React, { useState } from 'react';
import { X, Database, Copy, Check, Terminal, ExternalLink } from 'lucide-react';

interface GoogleSqlGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GoogleSqlGuideModal: React.FC<GoogleSqlGuideModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const sqlCode = `-- ========================================================
-- বাগীশিক উ.মা সংসদ - PostgreSQL / MySQL Database Schema
-- Google Sheets & SQL Auto-Sync DDL Code
-- ========================================================

-- ১. কার্যকরী সদস্য টেবিল (Members Table)
CREATE TABLE members (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    position VARCHAR(100) NOT NULL,
    blood_group VARCHAR(10) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    image TEXT,
    bio TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ২. বিদ্যালয় টেবিল (Schools Table)
CREATE TABLE schools (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    address TEXT NOT NULL,
    established VARCHAR(20),
    total_students INT DEFAULT 0,
    gallery TEXT[], -- JSON or Array of photo URLs
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ৩. শিক্ষক টেবিল (Teachers Table)
CREATE TABLE teachers (
    id VARCHAR(50) PRIMARY KEY,
    school_id VARCHAR(50) REFERENCES schools(id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    role VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    image TEXT
);

-- ৪. শিক্ষার্থী টেবিল (Students Table)
CREATE TABLE students (
    id VARCHAR(50) PRIMARY KEY,
    school_id VARCHAR(50) REFERENCES schools(id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    class_name VARCHAR(50) NOT NULL,
    roll VARCHAR(20),
    guardian_phone VARCHAR(20) NOT NULL,
    image TEXT
);

-- ৫. ইভেন্ট টেবিল (Events Table)
CREATE TABLE events (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(250) NOT NULL,
    date VARCHAR(50) NOT NULL,
    location VARCHAR(200),
    description TEXT,
    images TEXT[],
    income_total NUMERIC(12, 2) DEFAULT 0,
    expense_total NUMERIC(12, 2) DEFAULT 0
);

-- ৬. আয় ও ব্যয় লেনদেন টেবিল (Transactions Table)
CREATE TABLE transactions (
    id VARCHAR(50) PRIMARY KEY,
    event_id VARCHAR(50) REFERENCES events(id) ON DELETE SET NULL,
    title VARCHAR(200) NOT NULL,
    type VARCHAR(20) NOT NULL CHECK (type IN ('income', 'expense')),
    amount NUMERIC(12, 2) NOT NULL,
    donor_or_receiver VARCHAR(200) NOT NULL,
    date VARCHAR(50) NOT NULL,
    category VARCHAR(100) NOT NULL,
    notes TEXT
);

-- ৭. এডমিন ইউজার টেবিল (Admins Table)
CREATE TABLE admins (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    pin VARCHAR(50) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('master', 'sub'))
);
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(sqlCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-hidden bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-blue-200 dark:border-gray-800 flex flex-col">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-6 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
              <Database className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold">গুগল শিট ও এসকিউএল (SQL) ডাটাবেজ গাইড</h3>
              <p className="text-xs text-blue-100 mt-0.5">অটো টেবিল ক্রিয়েট করার জন্য প্রয়োজনীয় এসকিউএল ডিডিএল কোড</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          <div className="bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 rounded-2xl p-4 text-xs text-blue-800 dark:text-blue-300 space-y-2">
            <p className="font-bold flex items-center gap-1.5">
              <Terminal className="w-4 h-4" />
              <span>নির্দেশনা ও গুগল শিট ইন্টিগ্রেশন:</span>
            </p>
            <p>
              আপনি যদি এই অ্যাপ্লিকেশনটি গুগল শিটের (Google Sheets) সাথে যুক্ত করতে চান, তবে Google Apps Script অথবা Supabase / PostgreSQL-এ নিচের SQL কোড রান করে স্বয়ংক্রিয়ভাবে সকল টেবিল তৈরি করতে পারবেন।
            </p>
          </div>

          <div className="relative">
            <button
              onClick={handleCopy}
              className="absolute top-3 right-3 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow"
            >
              {copied ? <Check className="w-4 h-4 text-green-300" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'কপি হয়েছে!' : 'কোড কপি করুন'}</span>
            </button>
            <pre className="p-4 bg-gray-900 text-gray-200 rounded-2xl text-xs font-mono overflow-x-auto leading-relaxed border border-gray-800">
              {sqlCode}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between shrink-0">
          <span className="text-xs text-gray-500">বাগীশিক উ.মা সংসদ ডাটাবেজ আর্কিটেকচার</span>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 text-gray-800 dark:text-white font-medium rounded-xl text-xs transition"
          >
            বন্ধ করুন
          </button>
        </div>

      </div>
    </div>
  );
};
