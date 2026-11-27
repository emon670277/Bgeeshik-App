import React, { useState } from 'react';
import { School, AdminUser, Teacher, Student, AttendanceMonth } from '../types';
import { School as SchoolIcon, MapPin, Users, Calendar, Phone, Plus, Trash2, ArrowLeft, Image as ImageIcon, Sparkles, BookOpen } from 'lucide-react';
import { AttendanceView } from './AttendanceView';

interface SchoolsSectionProps {
  schools: School[];
  currentAdmin: AdminUser | null;
  onAddSchool: (school: School) => void;
  onUpdateSchool: (school: School) => void;
  onDeleteSchool: (id: string) => void;
}

export const SchoolsSection: React.FC<SchoolsSectionProps> = ({
  schools,
  currentAdmin,
  onAddSchool,
  onUpdateSchool,
  onDeleteSchool,
}) => {
  const [selectedSchoolId, setSelectedSchoolId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'cards' | 'detail' | 'attendance'>('cards');
  const [isAddSchoolModalOpen, setIsAddSchoolModalOpen] = useState(false);
  const [isAddTeacherModalOpen, setIsAddTeacherModalOpen] = useState(false);
  const [isAddStudentModalOpen, setIsAddStudentModalOpen] = useState(false);
  const [isAddGalleryModalOpen, setIsAddGalleryModalOpen] = useState(false);

  // New School Form
  const [newSchName, setNewSchName] = useState('');
  const [newSchAddress, setNewSchAddress] = useState('');
  const [newSchEstablished, setNewSchEstablished] = useState('২০২৪');

  // New Teacher Form
  const [tName, setTName] = useState('');
  const [tRole, setTRole] = useState('সহকারী শিক্ষক');
  const [tPhone, setTPhone] = useState('');
  const [tImage, setTImage] = useState('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80');

  // New Student Form
  const [sName, setSName] = useState('');
  const [sClass, setSClass] = useState('পঞ্চম শ্রেণি');
  const [sPhone, setSPhone] = useState('');
  const [sImage, setSImage] = useState('https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=400&q=80');

  // New Gallery URL
  const [gUrl, setGUrl] = useState('');

  const selectedSchool = schools.find(s => s.id === selectedSchoolId);

  const handleCreateSchool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSchName || !newSchAddress) return;

    const newSchoolObj: School = {
      id: `sch_${Date.now()}`,
      name: newSchName,
      address: newSchAddress,
      established: newSchEstablished,
      totalStudents: 0,
      teachers: [],
      students: [],
      gallery: ['https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80'],
      attendanceData: {}
    };

    onAddSchool(newSchoolObj);
    setNewSchName('');
    setNewSchAddress('');
    setIsAddSchoolModalOpen(false);
  };

  const handleCreateTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSchool || !tName || !tPhone) return;

    const newT: Teacher = {
      id: `t_${Date.now()}`,
      name: tName,
      role: tRole,
      phone: tPhone,
      image: tImage
    };

    const updated = {
      ...selectedSchool,
      teachers: [...selectedSchool.teachers, newT]
    };
    onUpdateSchool(updated);
    setTName('');
    setTPhone('');
    setIsAddTeacherModalOpen(false);
  };

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSchool || !sName || !sPhone) return;

    const newS: Student = {
      id: `s_${Date.now()}`,
      name: sName,
      className: sClass,
      roll: String(selectedSchool.students.length + 1),
      guardianPhone: sPhone,
      image: sImage
    };

    const updated = {
      ...selectedSchool,
      totalStudents: selectedSchool.totalStudents + 1,
      students: [...selectedSchool.students, newS]
    };
    onUpdateSchool(updated);
    setSName('');
    setSPhone('');
    setIsAddStudentModalOpen(false);
  };

  const handleAddGalleryPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSchool || !gUrl) return;

    const updated = {
      ...selectedSchool,
      gallery: [gUrl, ...selectedSchool.gallery]
    };
    onUpdateSchool(updated);
    setGUrl('');
    setIsAddGalleryModalOpen(false);
  };

  const handleUpdateAttendance = (schoolId: string, monthName: string, updatedMonth: AttendanceMonth) => {
    const sch = schools.find(s => s.id === schoolId);
    if (!sch) return;

    const updated = {
      ...sch,
      attendanceData: {
        ...sch.attendanceData,
        [monthName]: updatedMonth
      }
    };
    onUpdateSchool(updated);
  };

  // If Attendance view
  if (viewMode === 'attendance' && selectedSchool) {
    return (
      <AttendanceView
        school={selectedSchool}
        onBack={() => setViewMode('detail')}
        currentAdmin={currentAdmin}
        onUpdateAttendance={handleUpdateAttendance}
      />
    );
  }

  // If Detail View
  if (viewMode === 'detail' && selectedSchool) {
    return (
      <div className="space-y-8 animate-fadeIn pb-20">
        {/* Back and Mode Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => { setSelectedSchoolId(null); setViewMode('cards'); }}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-white rounded-xl text-xs font-bold transition shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>সকল স্কুলের তালিকায় ফিরে যান</span>
          </button>

          <button
            onClick={() => setViewMode('attendance')}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl text-xs font-bold transition shadow-md"
          >
            <Calendar className="w-4 h-4" />
            <span>স্কুল হাজিরা সেকশন (Attendance)</span>
          </button>
        </div>

        {/* School Hero Banner */}
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-56 h-56 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold">
              প্রতিষ্ঠিত: {selectedSchool.established}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-3 mb-2">{selectedSchool.name}</h2>
            <p className="flex items-center gap-1.5 text-emerald-100 text-sm">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{selectedSchool.address}</span>
            </p>

            <div className="flex flex-wrap gap-4 mt-6">
              <div className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-xl text-xs font-semibold">
                শিক্ষকবৃন্দ: {selectedSchool.teachers.length} জন
              </div>
              <div className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-xl text-xs font-semibold">
                মোট শিক্ষার্থী: {selectedSchool.totalStudents} জন
              </div>
            </div>
          </div>
        </div>

        {/* School Gallery Section */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 sm:p-8 shadow-xl border border-emerald-100 dark:border-gray-700 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 rounded-xl">
                <ImageIcon className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">স্কুলের ছবি ও গ্যালারি</h3>
            </div>

            {currentAdmin && (
              <button
                onClick={() => setIsAddGalleryModalOpen(true)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs transition shadow flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>ছবি আপলোড করুন</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedSchool.gallery.map((img, idx) => (
              <div key={idx} className="relative h-48 rounded-2xl overflow-hidden shadow-md group">
                <img src={img} alt="School Gallery" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
              </div>
            ))}
          </div>
        </div>

        {/* Teachers Section */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 sm:p-8 shadow-xl border border-emerald-100 dark:border-gray-700 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2.5 bg-blue-100 dark:bg-blue-950 text-blue-600 rounded-xl">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">শিক্ষকবৃন্দ</h3>
            </div>

            {currentAdmin && (
              <button
                onClick={() => setIsAddTeacherModalOpen(true)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs transition shadow flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>শিক্ষক যুক্ত করুন</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {selectedSchool.teachers.map(teacher => (
              <div key={teacher.id} className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm">
                <img src={teacher.image} alt={teacher.name} className="w-16 h-16 rounded-2xl object-cover shadow" />
                <div>
                  <span className="inline-block px-2.5 py-0.5 bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-[11px] font-bold rounded-md mb-1">
                    {teacher.role}
                  </span>
                  <h4 className="font-bold text-gray-900 dark:text-white">{teacher.name}</h4>
                  <a href={`tel:${teacher.phone}`} className="flex items-center gap-1 text-xs text-gray-500 hover:text-orange-600 mt-1">
                    <Phone className="w-3.5 h-3.5" />
                    <span>{teacher.phone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Students Scrollable Cards Section */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 sm:p-8 shadow-xl border border-emerald-100 dark:border-gray-700 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2.5 bg-orange-100 dark:bg-orange-950 text-orange-600 rounded-xl">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">শিক্ষার্থী তালিকা ({selectedSchool.students.length} জন)</h3>
            </div>

            {currentAdmin && (
              <button
                onClick={() => setIsAddStudentModalOpen(true)}
                className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl text-xs transition shadow flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>শিক্ষার্থী যুক্ত করুন</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {selectedSchool.students.map(student => (
              <div key={student.id} className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-3 mb-3">
                  <img src={student.image} alt={student.name} className="w-12 h-12 rounded-xl object-cover shadow" />
                  <div>
                    <h4 className="font-bold text-sm text-gray-900 dark:text-white">{student.name}</h4>
                    <p className="text-xs text-orange-600 dark:text-orange-400 font-semibold">{student.className}</p>
                  </div>
                </div>
                <div className="pt-2 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between text-xs text-gray-500">
                  <span>রোল: #{student.roll}</span>
                  <a href={`tel:${student.guardianPhone}`} className="text-blue-600 hover:underline flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    <span>অভিভাবক</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add Teacher Modal */}
        {isAddTeacherModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
            <div className="relative w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-blue-200">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white text-center">
                <h3 className="text-xl font-bold">শিক্ষক যুক্ত করুন</h3>
              </div>
              <form onSubmit={handleCreateTeacher} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">শিক্ষকের নাম</label>
                  <input type="text" value={tName} onChange={e => setTName(e.target.value)} placeholder="নাম" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">পদবী</label>
                  <input type="text" value={tRole} onChange={e => setTRole(e.target.value)} placeholder="প্রধান শিক্ষক / সহকারী শিক্ষক" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">ফোন নম্বর</label>
                  <input type="text" value={tPhone} onChange={e => setTPhone(e.target.value)} placeholder="017xxxxxxxx" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">ছবির URL</label>
                  <input type="text" value={tImage} onChange={e => setTImage(e.target.value)} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" />
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setIsAddTeacherModalOpen(false)} className="flex-1 py-2.5 bg-gray-200 rounded-xl text-sm">বাতিল</button>
                  <button type="submit" className="flex-1 py-2.5 bg-blue-600 text-white font-semibold rounded-xl text-sm">সংরক্ষণ</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Add Student Modal */}
        {isAddStudentModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
            <div className="relative w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-orange-200">
              <div className="bg-gradient-to-r from-orange-600 to-amber-600 p-6 text-white text-center">
                <h3 className="text-xl font-bold">শিক্ষার্থী যুক্ত করুন</h3>
              </div>
              <form onSubmit={handleCreateStudent} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">শিক্ষার্থীর নাম</label>
                  <input type="text" value={sName} onChange={e => setSName(e.target.value)} placeholder="নাম" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">শ্রেণি</label>
                  <input type="text" value={sClass} onChange={e => setSClass(e.target.value)} placeholder="যেমন: পঞ্চম শ্রেণি" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">অভিভাবকের ফোন নম্বর</label>
                  <input type="text" value={sPhone} onChange={e => setSPhone(e.target.value)} placeholder="017xxxxxxxx" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">ছবির URL</label>
                  <input type="text" value={sImage} onChange={e => setSImage(e.target.value)} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" />
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setIsAddStudentModalOpen(false)} className="flex-1 py-2.5 bg-gray-200 rounded-xl text-sm">বাতিল</button>
                  <button type="submit" className="flex-1 py-2.5 bg-orange-600 text-white font-semibold rounded-xl text-sm">সংরক্ষণ</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Add Gallery Photo Modal */}
        {isAddGalleryModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
            <div className="relative w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-emerald-200">
              <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-6 text-white text-center">
                <h3 className="text-xl font-bold">স্কুলের ছবি আপলোড করুন</h3>
              </div>
              <form onSubmit={handleAddGalleryPhoto} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">ছবির লিংক (URL)</label>
                  <input type="text" value={gUrl} onChange={e => setGUrl(e.target.value)} placeholder="https://images.unsplash.com/..." className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setIsAddGalleryModalOpen(false)} className="flex-1 py-2.5 bg-gray-200 rounded-xl text-sm">বাতিল</button>
                  <button type="submit" className="flex-1 py-2.5 bg-emerald-600 text-white font-semibold rounded-xl text-sm">আপলোড</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Cards View (Default)
  return (
    <div className="space-y-6 pb-20 animate-fadeIn">
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-xs font-semibold mb-2">
            <SchoolIcon className="w-4 h-4" />
            <span>শিক্ষাঙ্গন পরিচালনা</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold">পরিচালিত বিদ্যালয়সমূহ ({schools.length} টি)</h2>
          <p className="text-emerald-100 text-xs sm:text-sm mt-1">
            বাগীশিক উ.মা সংসদের তত্ত্বাবধানে পরিচালিত সকল স্কুলের তালিকা, শিক্ষক, শিক্ষার্থী ও হাজিরা
          </p>
        </div>

        {currentAdmin && (
          <button
            onClick={() => setIsAddSchoolModalOpen(true)}
            className="px-5 py-2.5 bg-white text-emerald-700 hover:bg-emerald-50 font-bold rounded-xl shadow-lg transition flex items-center gap-2 text-sm shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>নতুন স্কুল যুক্ত করুন</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {schools.map((school, idx) => (
          <div
            key={school.id}
            onClick={() => { setSelectedSchoolId(school.id); setViewMode('detail'); }}
            className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg border border-emerald-100 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer group"
          >
            <div>
              <div className="relative h-48 overflow-hidden bg-gradient-to-tr from-emerald-600 to-teal-500">
                <img
                  src={school.gallery[0] || 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80'}
                  alt={school.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                <span className="absolute top-3 right-3 px-3 py-1 bg-emerald-600 text-white text-xs font-bold rounded-full shadow-md">
                  est. {school.established}
                </span>

                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/40 backdrop-blur-md text-white text-[11px] font-semibold rounded-full">
                  স্কুল #{idx + 1}
                </span>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h3 className="text-xl font-bold drop-shadow">{school.name}</h3>
                  <p className="flex items-center gap-1 text-xs text-emerald-100 mt-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{school.address}</span>
                  </p>
                </div>
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-300 font-medium">
                  <span>শিক্ষকবৃন্দ: {school.teachers.length} জন</span>
                  <span>মোট শিক্ষার্থী: {school.totalStudents} জন</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 flex items-center justify-between border-t border-gray-100 dark:border-gray-700">
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 group-hover:translate-x-1 transition">
                সব তথ্য ও হাজিরা দেখুন →
              </span>

              {currentAdmin && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteSchool(school.id);
                  }}
                  className="p-2 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-600 hover:bg-red-100 transition border border-red-200 dark:border-red-900"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add School Modal */}
      {isAddSchoolModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-emerald-200">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-6 text-white text-center">
              <h3 className="text-xl font-bold">নতুন স্কুল যুক্ত করুন</h3>
            </div>
            <form onSubmit={handleCreateSchool} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">স্কুলের নাম</label>
                <input type="text" value={newSchName} onChange={e => setNewSchName(e.target.value)} placeholder="স্কুলের নাম" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">ঠিকানা / লোকেশন</label>
                <input type="text" value={newSchAddress} onChange={e => setNewSchAddress(e.target.value)} placeholder="ঠিকানা" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">প্রতিষ্ঠিত সন</label>
                <input type="text" value={newSchEstablished} onChange={e => setNewSchEstablished(e.target.value)} placeholder="২০২৬" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setIsAddSchoolModalOpen(false)} className="flex-1 py-2.5 bg-gray-200 rounded-xl text-sm">বাতিল</button>
                <button type="submit" className="flex-1 py-2.5 bg-emerald-600 text-white font-semibold rounded-xl text-sm">সংরক্ষণ করুন</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
