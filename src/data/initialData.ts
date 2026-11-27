import { Member, School, EventItem, Transaction, BannerSlide, AdminUser } from '../types';

export const initialMembers: Member[] = [
  { id: 'm1', name: 'প্রদীপ কুমার দাস', position: 'কেন্দ্রীয় সভাপতি', bloodGroup: 'A+', phone: '01711223344', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80', bio: 'সংগঠনের প্রতিষ্ঠাতা ও প্রধান উপদেষ্টা।' },
  { id: 'm2', name: 'সুব্রত রায় চৌধুরী', position: 'সহ-সভাপতি', bloodGroup: 'B+', phone: '01822334455', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80' },
  { id: 'm3', name: 'পার্থ সারথি দেব', position: 'সাধারণ সম্পাদক', bloodGroup: 'O+', phone: '01933445566', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80' },
  { id: 'm4', name: 'সঞ্জিত কুমার শীল', position: 'যুগ্ম সাধারণ সম্পাদক', bloodGroup: 'AB+', phone: '01644556677', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80' },
  { id: 'm5', name: 'বিপ্লব কান্তি দে', position: 'সাংগঠনিক সম্পাদক', bloodGroup: 'A-', phone: '01555667788', image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80' },
  { id: 'm6', name: 'রূপক দেবনাথ', position: 'কোষাধ্যক্ষ', bloodGroup: 'B-', phone: '01766778899', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80' },
  { id: 'm7', name: 'সুমন চন্দ্র নাথ', position: 'প্রচার সম্পাদক', bloodGroup: 'O-', phone: '01877889900', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80' },
  { id: 'm8', name: 'পপি রানী দে', position: 'দপ্তর সম্পাদক', bloodGroup: 'AB-', phone: '01988990011', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80' },
  { id: 'm9', name: 'সঞ্চিতা ভট্টাচার্য', position: 'শিক্ষা ও সংস্কৃতি সম্পাদক', bloodGroup: 'A+', phone: '01699001122', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80' },
  { id: 'm10', name: 'দিবাকর কর', position: 'সমাজকল্যাণ সম্পাদক', bloodGroup: 'B+', phone: '01710112233', image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80' },
  { id: 'm11', name: 'সুকান্ত ভট্টাচার্য', position: 'ধর্ম বিষয়ক সম্পাদক', bloodGroup: 'O+', phone: '01811223344', image: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=600&q=80' },
  { id: 'm12', name: 'অনুপম সরকার', position: 'ক্রীড়া সম্পাদক', bloodGroup: 'AB+', phone: '01912233445', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80' },
  { id: 'm13', name: 'ঝর্ণা রানী দাস', position: 'মহিলা বিষয়ক সম্পাদিকা', bloodGroup: 'A+', phone: '01613344556', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80' },
  { id: 'm14', name: 'তন্ময় সূত্রধর', position: 'আইন বিষয়ক সম্পাদক', bloodGroup: 'B+', phone: '01714455667', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80' },
  { id: 'm15', name: 'সঞ্জয় দেবনাথ', position: 'তথ্য ও প্রযুক্তি সম্পাদক', bloodGroup: 'O+', phone: '01815566778', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80' },
  { id: 'm16', name: 'প্রণব চন্দ্র দাস', position: 'কার্যকরী সদস্য', bloodGroup: 'AB+', phone: '01916677889', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80' },
  { id: 'm17', name: 'মিতালী চক্রবর্তী', position: 'কার্যকরী সদস্য', bloodGroup: 'A-', phone: '01617788990', image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80' },
  { id: 'm18', name: 'জয়ন্ত কুমার পাল', position: 'কার্যকরী সদস্য', bloodGroup: 'B-', phone: '01718899001', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80' },
  { id: 'm19', name: 'বাপ্পী দেব', position: 'কার্যকরী সদস্য', bloodGroup: 'O-', phone: '01819900112', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80' },
  { id: 'm20', name: 'শম্পা রানী শীল', position: 'কার্যকরী সদস্য', bloodGroup: 'AB-', phone: '01920011223', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80' },
  { id: 'm21', name: 'সাগর চন্দ', position: 'কার্যকরী সদস্য', bloodGroup: 'A+', phone: '01621122334', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80' },
  { id: 'm22', name: 'কনক কান্তি রায়', position: 'কার্যকরী সদস্য', bloodGroup: 'B+', phone: '01722233445', image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80' },
  { id: 'm23', name: 'সুদীপ্ত দেব', position: 'কার্যকরী সদস্য', bloodGroup: 'O+', phone: '01823344556', image: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=600&q=80' },
  { id: 'm24', name: 'রুমা রানী দে', position: 'কার্যকরী সদস্য', bloodGroup: 'AB+', phone: '01924455667', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80' },
  { id: 'm25', name: 'হৃদয় চন্দ্র দাস', position: 'কার্যকরী সদস্য', bloodGroup: 'A+', phone: '01625566778', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80' },
  { id: 'm26', name: 'পার্থ প্রতিম কর', position: 'কার্যকরী সদস্য', bloodGroup: 'B+', phone: '01726677889', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80' },
  { id: 'm27', name: 'নিবেদিতা পাল', position: 'কার্যকরী সদস্য', bloodGroup: 'O+', phone: '01827788990', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80' },
  { id: 'm28', name: 'শুভ্রজিত নাগ', position: 'কার্যকরী সদস্য', bloodGroup: 'AB+', phone: '01928899001', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80' },
  { id: 'm29', name: 'সঞ্জীব কুমার দে', position: 'কার্যকরী সদস্য', bloodGroup: 'A-', phone: '01629900112', image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80' },
  { id: 'm30', name: 'তনুশ্রী রায়', position: 'কার্যকরী সদস্য', bloodGroup: 'B-', phone: '01730011223', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80' },
  { id: 'm31', name: 'সৌরভ কুমার শীল', position: 'কার্যকরী সদস্য', bloodGroup: 'O+', phone: '01831122334', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80' },
];

export const initialSchools: School[] = [
  {
    id: 'sch1',
    name: 'শ্রীমঙ্গল আদর্শ শিশু নিকেতন',
    address: 'স্টেশন রোড, শ্রীমঙ্গল, মৌলভীবাজার',
    established: '২০১২',
    totalStudents: 120,
    teachers: [
      { id: 't1', name: 'বিজয় কৃষ্ণ কর', role: 'প্রধান শিক্ষক', phone: '01711334455', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80' },
      { id: 't2', name: 'অর্পিতা রানী দাস', role: 'সহকারী শিক্ষক', phone: '01822445566', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80' }
    ],
    students: [
      { id: 's1', name: 'অনুরুদ্ধ দেব', className: 'পঞ্চম শ্রেণি', roll: '০১', guardianPhone: '01711001122', image: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=400&q=80' },
      { id: 's2', name: 'প্রিয়াংকা শীল', className: 'চতুর্থ শ্রেণি', roll: '০২', guardianPhone: '01822112233', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80' },
      { id: 's3', name: 'সৌমেন দাস', className: 'তৃতীয় শ্রেণি', roll: '০৩', guardianPhone: '01933223344', image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80' },
      { id: 's4', name: 'পূজা রানী দে', className: 'দ্বিতীয় শ্রেণি', roll: '০৪', guardianPhone: '01644334455', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=800&q=80'
    ],
    attendanceData: {
      'জানুয়ারি ২০২৬': {
        monthName: 'জানুয়ারি ২০২৬',
        totalClassesHeld: 24,
        avgAttendanceRate: 92,
        days: [
          {
            date: '২০২৬-০১-১০',
            totalClasses: 4,
            presentCount: 3,
            absentCount: 1,
            records: [
              { studentId: 's1', status: 'present' },
              { studentId: 's2', status: 'present' },
              { studentId: 's3', status: 'present' },
              { studentId: 's4', status: 'absent' }
            ]
          },
          {
            date: '২০২৬-০১-১৭',
            totalClasses: 4,
            presentCount: 4,
            absentCount: 0,
            records: [
              { studentId: 's1', status: 'present' },
              { studentId: 's2', status: 'present' },
              { studentId: 's3', status: 'present' },
              { studentId: 's4', status: 'present' }
            ]
          }
        ]
      },
      'ফেব্রুয়ারি ২০২৬': {
        monthName: 'ফেব্রুয়ারি ২০২৬',
        totalClassesHeld: 22,
        avgAttendanceRate: 95,
        days: [
          {
            date: '২০২৬-০২-০৫',
            totalClasses: 4,
            presentCount: 4,
            absentCount: 0,
            records: [
              { studentId: 's1', status: 'present' },
              { studentId: 's2', status: 'present' },
              { studentId: 's3', status: 'present' },
              { studentId: 's4', status: 'present' }
            ]
          }
        ]
      }
    }
  },
  {
    id: 'sch2',
    name: 'উমা প্রসাদ স্মৃতি প্রাথমিক বিদ্যালয়',
    address: 'ভবানিপুর, শ্রীমঙ্গল',
    established: '২০১৫',
    totalStudents: 95,
    teachers: [
      { id: 't3', name: 'সুশীল কুমার দেব', role: 'প্রধান শিক্ষক', phone: '01712445566', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80' }
    ],
    students: [
      { id: 's5', name: 'দীপক শীল', className: 'পঞ্চম শ্রেণি', roll: '০১', guardianPhone: '01811556677', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80' },
      { id: 's6', name: 'সোনিয়া রানী দাস', className: 'চতুর্থ শ্রেণি', roll: '০২', guardianPhone: '01922667788', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80'
    ],
    attendanceData: {
      'জানুয়ারি ২০২৬': {
        monthName: 'জানুয়ারি ২০২৬',
        totalClassesHeld: 24,
        avgAttendanceRate: 90,
        days: [
          {
            date: '২০২৬-০১-১২',
            totalClasses: 4,
            presentCount: 2,
            absentCount: 0,
            records: [
              { studentId: 's5', status: 'present' },
              { studentId: 's6', status: 'present' }
            ]
          }
        ]
      }
    }
  },
  {
    id: 'sch3',
    name: 'রামকৃষ্ণ মিশন শিশু শিক্ষালয়',
    address: 'মিশন রোড, শ্রীমঙ্গল',
    established: '২০১৭',
    totalStudents: 110,
    teachers: [
      { id: 't4', name: 'অসীম কুমার ভট্টাচার্য', role: 'প্রধান শিক্ষক', phone: '01913556677', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80' },
      { id: 't5', name: 'বুলবুলি রানী দেব', role: 'সহকারী শিক্ষক', phone: '01614667788', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80' }
    ],
    students: [
      { id: 's7', name: 'সৌরভ দেবনাথ', className: 'পঞ্চম শ্রেণি', roll: '০১', guardianPhone: '01713667788', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80'
    ],
    attendanceData: {
      'জানুয়ারি ২০২৬': {
        monthName: 'জানুয়ারি ২০২৬',
        totalClassesHeld: 24,
        avgAttendanceRate: 88,
        days: []
      }
    }
  },
  {
    id: 'sch4',
    name: 'বিবেকানন্দ শিশু কানন',
    address: 'কালীঘাট রোড, শ্রীমঙ্গল',
    established: '২০১৮',
    totalStudents: 80,
    teachers: [
      { id: 't6', name: 'নির্মল চন্দ্র শীল', role: 'প্রধান শিক্ষক', phone: '01815778899', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80' }
    ],
    students: [
      { id: 's8', name: 'রিমঝিম দাস', className: 'তৃতীয় শ্রেণি', roll: '০১', guardianPhone: '01814778899', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80'
    ],
    attendanceData: {}
  },
  {
    id: 'sch5',
    name: 'সরস্বতী প্রাক-প্রাথমিক বিদ্যালয়',
    address: 'নোয়াগাঁও, শ্রীমঙ্গল',
    established: '২০২০',
    totalStudents: 65,
    teachers: [
      { id: 't7', name: 'রূপালী রানী দেব', role: 'প্রধান শিক্ষক', phone: '01916889900', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80' }
    ],
    students: [
      { id: 's9', name: 'জয়ন্ত শীল', className: 'দ্বিতীয় শ্রেণি', roll: '০১', guardianPhone: '01915889900', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80'
    ],
    attendanceData: {}
  },
  {
    id: 'sch6',
    name: 'গীতা প্রবচন ও শিশু শিক্ষা কেন্দ্র',
    address: 'বিলাশপুর, শ্রীমঙ্গল',
    established: '২০২২',
    totalStudents: 75,
    teachers: [
      { id: 't8', name: 'শংকর কুমার চন্দ', role: 'প্রধান শিক্ষক', phone: '01717990011', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80' }
    ],
    students: [
      { id: 's10', name: 'সুকান্ত দাস', className: 'চতুর্থ শ্রেণি', roll: '০১', guardianPhone: '01716990011', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=800&q=80'
    ],
    attendanceData: {}
  }
];

export const initialEvents: EventItem[] = [
  {
    id: 'ev1',
    title: 'শ্রী শ্রী সরস্বতী পূজা ও সাংস্কৃতিক উৎসব ২০২৬',
    date: '২০২৬-০২-০২',
    location: 'শ্রীমঙ্গল কেন্দ্রীয় নাট্যমঞ্চ',
    description: 'বাগীশিক উ.মা সংসদের উদ্যোগে অত্যন্ত জাঁকজমকপূর্ণভাবে উদযাপিত হলো শ্রী শ্রী সরস্বতী পূজা ও বার্ষিক সাংস্কৃতিক উৎসব। অনুষ্ঠানে প্রধান অতিথি হিসেবে উপস্থিত ছিলেন বিশিষ্ট শিক্ষাবিদগণ এবং ছয়টি স্কুলের শত শত শিক্ষার্থী ও শিক্ষকবৃন্দ। দিনব্যাপী কর্মসূচির মধ্যে ছিল পূজা অর্চনা, পুষ্পাঞ্জলি প্রদান, আলোচনা সভা, মেধাবী শিক্ষার্থীদের সংবর্ধনা এবং মনোজ্ঞ সাংস্কৃতিক পরিবেশনা।',
    images: [
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80'
    ],
    incomeTotal: 45000,
    expenseTotal: 38000
  },
  {
    id: 'ev2',
    title: 'মেধাবী শিক্ষার্থী সংবর্ধনা ও বৃত্তি বিতরণ অনুষ্ঠান',
    date: '২০২৬-০১-১৫',
    location: 'উপজেলা মিলনায়তন, শ্রীমঙ্গল',
    description: 'সংগঠনের আওতাধীন ছয়টি স্কুলের বার্ষিক পরীক্ষায় কৃতি শিক্ষার্থীদের মাঝে শিক্ষা উপকরণ, সনদপত্র ও বৃত্তি প্রদান করা হয়। অনুষ্ঠানে অত্র অঞ্চলের গণ্যমান্য ব্যক্তিবর্গ উপস্থিত ছিলেন।',
    images: [
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80'
    ],
    incomeTotal: 25000,
    expenseTotal: 22500
  },
  {
    id: 'ev3',
    title: 'গীতা পাঠ প্রতিযোগিতা ও যুব সেমিনার',
    date: '২০২৫-১২-২০',
    location: 'শ্রীমঙ্গল রামকৃষ্ণ সেবা সংঘ',
    description: 'তরুণ প্রজন্মকে নৈতিক শিক্ষায় উদ্বুদ্ধ করতে এবং সনাতন ধর্মের শাশ্বত বাণী প্রচারে দিনব্যাপী গীতা পাঠ প্রতিযোগিতা ও বিশেষ সেমিনার অনুষ্ঠিত হয়।',
    images: [
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80'
    ],
    incomeTotal: 15000,
    expenseTotal: 13200
  }
];

export const initialTransactions: Transaction[] = [
  {
    id: 'tx1',
    eventId: 'ev1',
    title: 'সরস্বতী পূজা ফান্ড - কেন্দ্রীয় অনুদান',
    type: 'income',
    amount: 25000,
    donorOrReceiver: 'শ্রী প্রদীপ কুমার দাস (সভাপতি)',
    date: '২০২৬-০১-২৮',
    category: 'অনুদান',
    notes: 'কেন্দ্রীয় তহবিল থেকে প্রদানকৃত'
  },
  {
    id: 'tx2',
    eventId: 'ev1',
    title: 'স্থানীয় শুভানুধ্যায়ীদের দান',
    type: 'income',
    amount: 20000,
    donorOrReceiver: 'বিভিন্ন ব্যবসায়ী ও ভক্তবৃন্দ',
    date: '২০২৬-০১-৩০',
    category: 'চাঁদা ও অনুদান',
    notes: 'স্বেচ্ছায় প্রদত্ত'
  },
  {
    id: 'tx3',
    eventId: 'ev1',
    title: 'পূজা মণ্ডপ সাজসজ্জা ও সাউন্ড সিস্টেম',
    type: 'expense',
    amount: 18000,
    donorOrReceiver: 'মেসার্স সাউন্ড ওয়ার্ল্ড',
    date: '২০২৬-০১-৩১',
    category: 'অনুষ্ঠান খরচ',
    notes: 'লাইট ও সাউন্ড ভাড়া বাবদ'
  },
  {
    id: 'tx4',
    eventId: 'ev1',
    title: 'প্রসাদ বিতরণ ও অতিথি আপ্যায়ন',
    type: 'expense',
    amount: 20000,
    donorOrReceiver: 'ভান্ডার ঘর মিষ্টান্ন ভাণ্ডার',
    date: '২০২৬-০২-০২',
    category: 'আপ্যায়ন',
    notes: '১০০০ জনের প্রসাদ খরচ'
  },
  {
    id: 'tx5',
    eventId: 'ev2',
    title: 'বৃত্তি ও শিক্ষা উপকরণ অনুদান',
    type: 'income',
    amount: 25000,
    donorOrReceiver: 'এনআরবি ব্যাংক ট্রাস্ট',
    date: '২০২৬-০১-১০',
    category: 'অনুদান',
    notes: 'শিক্ষা বৃত্তি ফান্ড'
  },
  {
    id: 'tx6',
    eventId: 'ev2',
    title: 'শিক্ষার্থীদের ক্রেস্ট ও খাতা কলম ক্রয়',
    type: 'expense',
    amount: 22500,
    donorOrReceiver: 'ভাই ভাই বুক হাউজ',
    date: '২০২৬-০১-১৪',
    category: 'শিক্ষা উপকরণ',
    notes: '৫০ জন শিক্ষার্থীর জন্য'
  },
  {
    id: 'tx7',
    title: 'মাসিক সাংগঠনিক সাহায্য ও পরিচালনা',
    type: 'income',
    amount: 10000,
    donorOrReceiver: 'সদস্যবৃন্দের মাসিক চাঁদা',
    date: '২০২৬-০২-১০',
    category: 'সদস্য চাঁদা',
    notes: 'ফেব্রুয়ারি মাসের চাঁদা'
  },
  {
    id: 'tx8',
    title: 'অফিস স্টেশনারি ও যাতায়াত খরচ',
    type: 'expense',
    amount: 3500,
    donorOrReceiver: 'দপ্তর সম্পাদক',
    date: '২০২৬-০২-১৫',
    category: 'দাপ্তরিক খরচ',
    notes: 'ফাইল, কাগজ ও যাতায়াত'
  }
];

export const initialBanners: BannerSlide[] = [
  {
    id: 'b1',
    title: 'বাগীশিক উ.মা সংসদ, শ্রীমঙ্গল',
    subtitle: 'শিক্ষা, সংস্কৃতি ও নৈতিক মূল্যবোধ গঠনে নিবেদিত প্রাণ সংগঠন',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1600&q=80'
  },
  {
    id: 'b2',
    title: 'পরিচালিত হচ্ছে ৬টি আদর্শ বিদ্যালয়',
    subtitle: 'শিশুদের দীক্ষা ও প্রাথমিক শিক্ষায় অনন্য অবদান',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1600&q=80'
  },
  {
    id: 'b3',
    title: '৩১ জন নিবেদিতপ্রাণ কার্যকরী সদস্য',
    subtitle: 'সংগঠনের প্রতিটি কার্যক্রমে ঐক্যবদ্ধ নেতৃত্ব',
    image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=1600&q=80'
  },
  {
    id: 'b4',
    title: 'স্বচ্ছ হিসাব-নিকাশ ও অডিট সিস্টেম',
    subtitle: 'প্রতিটি ইভেন্টের আয়-ব্যয়ের স্বচ্ছ ভাউচার ও রিপোর্ট',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80'
  },
  {
    id: 'b5',
    title: 'বার্ষিক সাংস্কৃতিক ও ধর্মীয় উৎসব',
    subtitle: 'সরস্বতী পূজা, গীতা পাঠ ও প্রীতি ফুটবল টুর্নামেন্ট',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=80'
  }
];

export const initialAdmins: AdminUser[] = [
  { id: 'ad1', name: 'প্রধান প্রশাসক (Admin)', phone: '01700000000', pin: '12345', role: 'master' },
  { id: 'ad2', name: 'সহকারী প্রশাসক (Sub Admin)', phone: '01800000000', pin: '54321', role: 'sub' }
];
