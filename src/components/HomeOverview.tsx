import React from 'react';
import { HeroSlider } from './HeroSlider';
import { BannerSlide, School, Member, EventItem, Transaction } from '../types';
import { Users, School as SchoolIcon, Calendar, Wallet, ArrowRight, Award, BookOpen, HeartHandshake } from 'lucide-react';

interface HomeOverviewProps {
  banners: BannerSlide[];
  schools: School[];
  members: Member[];
  events: EventItem[];
  transactions: Transaction[];
  setActiveTab: (tab: string) => void;
}

export const HomeOverview: React.FC<HomeOverviewProps> = ({
  banners,
  schools,
  members,
  events,
  transactions,
  setActiveTab,
}) => {
  const totalStudents = schools.reduce((sum, s) => sum + s.totalStudents, 0);
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const totalSurplus = totalIncome - totalExpense;

  return (
    <div className="space-y-8 pb-16 animate-fadeIn">
      {/* Hero Banner Slider */}
      <HeroSlider slides={banners} />

      {/* Welcome Hero Box */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold tracking-wide">
            বাংলাদেশ গীতা শিক্ষা কমিটি (বাগীশিক)
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold mt-3 mb-4 leading-tight">
            বাগীশিক উ.মা সংসদ
          </h2>
          <p className="text-orange-100 text-sm sm:text-base leading-relaxed mb-6">
            সনাতন ধর্মীয় মূল্যবোধ, নৈতিক শিক্ষা ও আদর্শ নাগরিক গড়ে তোলার প্রত্যয়ে নিবেদিতপ্রাণ সংগঠন। বর্তমানে আমাদের তত্ত্বাবধানে শ্রীমঙ্গলে ৬টি বিদ্যালয় সফলভাবে পরিচালিত হচ্ছে এবং ৩১ জন নিবেদিতপ্রাণ কার্যকরী সদস্যের নেতৃত্বে নিয়মিত বিভিন্ন সামাজিক ও ধর্মীয় কার্যক্রম পরিচালিত হয়।
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setActiveTab('schools')}
              className="px-6 py-3 bg-white text-orange-700 hover:bg-orange-50 font-bold rounded-xl shadow-lg transition flex items-center gap-2 text-sm"
            >
              <SchoolIcon className="w-4 h-4" />
              <span>আমাদের স্কুলসমূহ</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab('members')}
              className="px-6 py-3 bg-black/20 hover:bg-black/30 text-white font-semibold rounded-xl backdrop-blur-md transition flex items-center gap-2 text-sm border border-white/20"
            >
              <Users className="w-4 h-4" />
              <span>কার্যকরী সদস্যবৃন্দ (৩১ জন)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Statistics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        
        <div 
          onClick={() => setActiveTab('members')}
          className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-lg border border-orange-100 dark:border-gray-700 hover:scale-[1.02] transition cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400 flex items-center justify-center mb-4 group-hover:rotate-6 transition">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
            {members.length} জন
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium mt-1">
            কার্যকরী পরিষদ সদস্য
          </p>
        </div>

        <div 
          onClick={() => setActiveTab('schools')}
          className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-lg border border-orange-100 dark:border-gray-700 hover:scale-[1.02] transition cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4 group-hover:rotate-6 transition">
            <SchoolIcon className="w-6 h-6" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
            {schools.length} টি
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium mt-1">
            পরিচালিত বিদ্যালয়
          </p>
        </div>

        <div 
          onClick={() => setActiveTab('schools')}
          className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-lg border border-orange-100 dark:border-gray-700 hover:scale-[1.02] transition cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4 group-hover:rotate-6 transition">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
            {totalStudents}+
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium mt-1">
            মোট শিক্ষার্থী
          </p>
        </div>

        <div 
          onClick={() => setActiveTab('economy')}
          className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-lg border border-orange-100 dark:border-gray-700 hover:scale-[1.02] transition cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4 group-hover:rotate-6 transition">
            <Wallet className="w-6 h-6" />
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white">
            ৳ {totalSurplus.toLocaleString()}
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium mt-1">
            মোট উদ্বৃত্ত তহবিল
          </p>
        </div>

      </div>

      {/* Featured Sections Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-lg border border-orange-100 dark:border-gray-700 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mb-4 font-bold text-xl">
              🎯
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">সংগঠনের লক্ষ্য ও উদ্দেশ্য</h3>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              শ্রীমগলে শিশু ও কিশোর-কিশোরীদের মাঝে নৈতিকতা, ধর্মীয় শিক্ষা, সততা এবং দেশপ্রেম জাগিয়ে তোলা। সুবিধাবंचित শিশুদের শিক্ষাদানে নিরলস কাজ করা।
            </p>
          </div>
          <button 
            onClick={() => setActiveTab('members')}
            className="mt-6 flex items-center gap-2 text-orange-600 dark:text-orange-400 font-semibold text-xs hover:gap-3 transition-all"
          >
            <span>সদস্য তালিকা দেখুন</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-lg border border-orange-100 dark:border-gray-700 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4 font-bold text-xl">
              🏫
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">স্কুল ও উপস্থিতি ব্যবস্থাপনা</h3>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              প্রতিটি স্কুলের শিক্ষক, শিক্ষার্থী, গ্যালারি এবং মাসভিত্তিক হাজিরা (Attendance) রেকর্ড খুব সহজেই যাচাই ও পরিচালনা করা যায়।
            </p>
          </div>
          <button 
            onClick={() => setActiveTab('schools')}
            className="mt-6 flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold text-xs hover:gap-3 transition-all"
          >
            <span>স্কুলগুলো ঘুরে দেখুন</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-lg border border-orange-100 dark:border-gray-700 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center mb-4 font-bold text-xl">
              📊
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">স্বচ্ছ হিসাব ও ভাউচার</h3>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              সংগঠনের সকল ইভেন্টের আয়-ব্যয়ের হিসাব, ফেসবুক পোস্ট স্টাইলের ইভেন্ট গ্যালারি এবং প্রফেশনাল পিডিএফ ভাউচার ডাউনলোড সুবিধা।
            </p>
          </div>
          <button 
            onClick={() => setActiveTab('economy')}
            className="mt-6 flex items-center gap-2 text-purple-600 dark:text-purple-400 font-semibold text-xs hover:gap-3 transition-all"
          >
            <span>হিসাব-নিকাশ চেক করুন</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};
