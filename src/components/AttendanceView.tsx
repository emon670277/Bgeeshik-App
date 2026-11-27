import React, { useState } from 'react';
import { School, AdminUser, AttendanceMonth } from '../types';
import { Calendar, CheckCircle, XCircle, Users, ArrowLeft, Clock, Award } from 'lucide-react';

interface AttendanceViewProps {
  school: School;
  onBack: () => void;
  currentAdmin: AdminUser | null;
  onUpdateAttendance: (schoolId: string, monthName: string, updatedMonth: AttendanceMonth) => void;
}

export const AttendanceView: React.FC<AttendanceViewProps> = ({
  school,
  onBack,
  currentAdmin,
  onUpdateAttendance,
}) => {
  const monthsList = [
    'জানুয়ারি ২০২৬', 'ফেব্রুয়ারি ২০২৬', 'মার্চ ২০২৬', 'এপ্রিল ২০২৬',
    'মে ২০২৬', 'জুন ২০২৬', 'জুলাই ২০২৬', 'আগস্ট ২০২৬',
    'সেপ্টেম্বর ২০২৬', 'অক্টোবর ২০২৬', 'নভেম্বর ২০২৬', 'ডিসেম্বর ২০২৬'
  ];

  const [selectedMonth, setSelectedMonth] = useState<string>(monthsList[0]);

  const currentAttendanceMonth: AttendanceMonth = school.attendanceData[selectedMonth] || {
    monthName: selectedMonth,
    totalClassesHeld: 24,
    avgAttendanceRate: 90,
    days: [
      {
        date: `${selectedMonth}-১৫`,
        totalClasses: 4,
        presentCount: school.students.length > 0 ? school.students.length - 1 : 0,
        absentCount: 1,
        records: school.students.map((s, idx) => ({
          studentId: s.id,
          status: idx === 0 ? 'absent' : 'present'
        }))
      }
    ]
  };

  const activeDay = currentAttendanceMonth.days[0] || {
    date: selectedMonth,
    totalClasses: 4,
    presentCount: school.students.length,
    absentCount: 0,
    records: school.students.map(s => ({ studentId: s.id, status: 'present' as const }))
  };

  const handleToggleStatus = (studentId: string) => {
    if (!currentAdmin) return;

    const updatedRecords = activeDay.records.map(r => {
      if (r.studentId === studentId) {
        return { ...r, status: r.status === 'present' ? ('absent' as const) : ('present' as const) };
      }
      return r;
    });

    const presentCount = updatedRecords.filter(r => r.status === 'present').length;
    const absentCount = updatedRecords.filter(r => r.status === 'absent').length;

    const updatedDay = { ...activeDay, presentCount, absentCount, records: updatedRecords };
    const updatedMonth: AttendanceMonth = {
      ...currentAttendanceMonth,
      days: [updatedDay, ...currentAttendanceMonth.days.slice(1)]
    };

    onUpdateAttendance(school.id, selectedMonth, updatedMonth);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-20">
      {/* Top Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-white rounded-xl text-xs font-bold transition shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>স্কুলের মূল পৃষ্ঠায় ফিরে যান</span>
        </button>
        <span className="text-xs font-semibold px-3 py-1 bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300 rounded-full">
          {school.name} - হাজিরা সেকশন
        </span>
      </div>

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-xs font-semibold w-max mb-2">
          <Calendar className="w-4 h-4" />
          <span>চলতি বছরের উপস্থিতি রেজিস্টার</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold">{school.name}</h2>
        <p className="text-emerald-100 text-xs sm:text-sm mt-1">
          মাসভিত্তিক হাজিরা, ক্লাস সংখ্যা এবং শিক্ষার্থীদের উপস্থিতি যাচাই করুন
        </p>
      </div>

      {/* Month Buttons Selector */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-3xl shadow-lg border border-emerald-100 dark:border-gray-700">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
          চলতি বছরের মাসসমূহ নির্বাচন করুন:
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5">
          {monthsList.map(m => {
            const isSelected = selectedMonth === m;
            return (
              <button
                key={m}
                onClick={() => setSelectedMonth(m)}
                className={`py-3 px-3 rounded-2xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
                  isSelected
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg scale-105'
                    : 'bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-gray-700 border border-gray-100 dark:border-gray-800'
                }`}
              >
                <Clock className="w-3.5 h-3.5 opacity-80" />
                <span>{m}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Month Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-md border border-emerald-100 dark:border-gray-700">
          <p className="text-xs text-gray-500 font-medium">নির্বাচিত মাস</p>
          <h4 className="text-xl font-bold text-gray-900 dark:text-white mt-1">{selectedMonth}</h4>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-md border border-emerald-100 dark:border-gray-700">
          <p className="text-xs text-gray-500 font-medium">মোট অনুষ্ঠিত ক্লাস</p>
          <h4 className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">{currentAttendanceMonth.totalClassesHeld} টি</h4>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-md border border-emerald-100 dark:border-gray-700">
          <p className="text-xs text-gray-500 font-medium">গড় উপস্থিতি হার</p>
          <h4 className="text-xl font-bold text-blue-600 dark:text-blue-400 mt-1">{currentAttendanceMonth.avgAttendanceRate}%</h4>
        </div>
      </div>

      {/* Student Attendance List Table */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-emerald-100 dark:border-gray-700">
        <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">শিক্ষার্থীদের হাজিরা তালিকা ({selectedMonth})</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              {currentAdmin ? 'এডমিন হিসেবে আপনি ক্লিক করে উপস্থিতি পরিবর্তন করতে পারবেন' : 'শিক্ষার্থীদের উপস্থিতি স্ট্যাটাস'}
            </p>
          </div>
          <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold rounded-full">
            মোট শিক্ষার্থী: {school.students.length} জন
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-900/50 text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                <th className="py-4 px-6">রোল / ক্রম</th>
                <th className="py-4 px-6">শিক্ষার্থীর নাম</th>
                <th className="py-4 px-6">শ্রেণি</th>
                <th className="py-4 px-6">অভিভাবক ফোন</th>
                <th className="py-4 px-6 text-center">উপস্থিতি স্ট্যাটাস</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700 text-sm">
              {school.students.map((student, idx) => {
                const record = activeDay.records.find(r => r.studentId === student.id);
                const isPresent = record ? record.status === 'present' : true;

                return (
                  <tr key={student.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition">
                    <td className="py-4 px-6 font-semibold text-gray-500">#{student.roll || (idx + 1)}</td>
                    <td className="py-4 px-6 flex items-center gap-3">
                      <img src={student.image} alt={student.name} className="w-10 h-10 rounded-full object-cover shadow" />
                      <div>
                        <div className="font-bold text-gray-900 dark:text-white">{student.name}</div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-600 dark:text-gray-300 font-medium">{student.className}</td>
                    <td className="py-4 px-6 text-gray-600 dark:text-gray-300 font-medium">{student.guardianPhone}</td>
                    <td className="py-4 px-6 text-center">
                      <button
                        onClick={() => handleToggleStatus(student.id)}
                        disabled={!currentAdmin}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition shadow-sm ${
                          isPresent
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                            : 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 border border-red-300 dark:border-red-900'
                        } ${currentAdmin ? 'cursor-pointer hover:scale-105' : 'cursor-default'}`}
                      >
                        {isPresent ? (
                          <>
                            <CheckCircle className="w-4 h-4 text-emerald-600" />
                            <span>উপস্থিত (Present)</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4 text-red-600" />
                            <span>অনুপস্থিত (Absent)</span>
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
