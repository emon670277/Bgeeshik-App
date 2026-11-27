export interface Member {
  id: string;
  name: string;
  position: string; // পদ
  bloodGroup: string; // ব্লাড গ্রুপ
  phone: string; // নাম্বার
  image: string; // ছবি URL
  bio?: string;
}

export interface Teacher {
  id: string;
  name: string;
  role: string; // প্রধান শিক্ষক / সহকারী শিক্ষক
  phone: string;
  image: string;
}

export interface Student {
  id: string;
  name: string;
  className: string; // কোন ক্লাসে পড়ে
  roll?: string;
  guardianPhone: string; // অভিভাবকের নাম্বার
  image: string;
}

export interface AttendanceDay {
  date: string;
  totalClasses: number;
  presentCount: number;
  absentCount: number;
  records: { studentId: string; status: 'present' | 'absent' }[];
}

export interface AttendanceMonth {
  monthName: string; // e.g. "জানুয়ারি ২০২৬", "ফেব্রুয়ারি ২০২৬"
  totalClassesHeld: number;
  avgAttendanceRate: number;
  days: AttendanceDay[];
}

export interface School {
  id: string;
  name: string;
  address: string;
  established: string;
  totalStudents: number;
  teachers: Teacher[];
  students: Student[];
  gallery: string[]; // স্কুলের ছবিসমূহ
  attendanceData: Record<string, AttendanceMonth>; // key: monthName
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  images: string[]; // ফেসবুক পোস্টের মতো একাধিক ছবি
  incomeTotal: number;
  expenseTotal: number;
}

export interface Transaction {
  id: string;
  eventId?: string; // связана ইভেন্ট আইডি (যদি থাকে)
  title: string;
  type: 'income' | 'expense';
  amount: number;
  donorOrReceiver: string; // কে দান করেছেন বা কাকে দেওয়া হয়েছে
  date: string;
  category: string; // যেমন: অনুদান, অনুষ্ঠান খরচ, যাতায়াত, ইত্যাদি
  notes?: string;
}

export interface BannerSlide {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface AdminUser {
  id: string;
  name: string;
  phone: string;
  pin: string;
  role: 'master' | 'sub';
}
