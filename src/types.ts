export type Jenjang = 'PAUD' | 'TK' | 'SD';

export type MainView = 'home' | 'profil' | 'program' | 'berita' | 'ppdb' | 'siakad';

export type SiakadRole = 'admin' | 'guru' | 'wali';

export type SiakadTab =
  | 'overview'
  | 'students'
  | 'ppdb'
  | 'grades'
  | 'tahfizh'
  | 'attendance'
  | 'schedule'
  | 'finance'
  | 'announcements';

export type PpdbStatus =
  | 'Menunggu Verifikasi'
  | 'Terjadwal Observasi'
  | 'Diterima'
  | 'Daftar Ulang'
  | 'Cadangan';

export interface PpdbRegistration {
  id: string;
  regCode: string;
  createdAt: string;
  academicYear: string;
  wave: 'Gelombang 1' | 'Gelombang 2' | 'Pindahan';
  jenjang: Jenjang;
  studentName: string;
  nik: string;
  nisn: string;
  gender: 'Laki-laki' | 'Perempuan';
  birthPlace: string;
  birthDate: string;
  previousSchool: string;
  currentHafalan: string;
  fatherName: string;
  motherName: string;
  parentPhone: string;
  parentEmail: string;
  parentJob: string;
  address: string;
  observationDate: string;
  observationSession: '08.30 - 10.00' | '10.30 - 12.00' | '13.30 - 15.00';
  status: PpdbStatus;
  committeeNote: string;
  migratedStudentId?: string;
}

export interface Student {
  id: string;
  nis: string;
  nisn: string;
  name: string;
  gender: 'Laki-laki' | 'Perempuan';
  jenjang: Jenjang;
  className: string;
  homeroomTeacher: string;
  birthDate: string;
  parentName: string;
  parentPhone: string;
  address: string;
  hafalanTargetJuz: number;
  hafalanCurrentJuz: number;
  status: 'Aktif' | 'Cuti' | 'Lulus';
  enrollmentYear: number;
}

export interface GradeRecord {
  id: string;
  studentId: string;
  semester: string;
  subject: string;
  teacher: string;
  tugas: number;
  uts: number;
  uas: number;
  note: string;
}

export interface TahfizhRecord {
  id: string;
  studentId: string;
  date: string;
  type: 'Ziyadah' | 'Murajaah';
  juz: number;
  surah: string;
  ayatRange: string;
  quality: 'Mumtaz' | 'Jayyid Jiddan' | 'Jayyid' | 'Maqbul';
  musyrif: string;
  notes: string;
}

export type AttendanceStatus = 'Hadir' | 'Sakit' | 'Izin' | 'Alpa';

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  className: string;
  status: AttendanceStatus;
  note: string;
}

export interface ScheduleSlot {
  id: string;
  jenjang: Jenjang;
  className: string;
  day: 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat';
  time: string;
  subject: string;
  teacher: string;
  room: string;
}

export type InvoiceStatus = 'Lunas' | 'Belum Bayar' | 'Menunggu Konfirmasi';

export interface FinanceInvoice {
  id: string;
  invoiceNo: string;
  studentId: string;
  title: string;
  category: 'SPP Bulanan' | 'Daftar Ulang' | 'Kegiatan' | 'Seragam & Buku';
  period: string;
  dueDate: string;
  amount: number;
  status: InvoiceStatus;
  paidAt?: string;
  paymentMethod?: string;
}

export interface Announcement {
  id: string;
  title: string;
  category: 'Akademik' | 'Tahfizh' | 'PPDB' | 'Kegiatan';
  target: 'Semua' | 'PAUD' | 'TK' | 'SD' | 'Wali Murid';
  date: string;
  author: string;
  content: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  category: 'Prestasi' | 'Agenda' | 'Program' | 'Opini';
  date: string;
  readTime: string;
  excerpt: string;
  body: string[];
  image?: string;
}

export interface SchoolDatabase {
  students: Student[];
  ppdb: PpdbRegistration[];
  grades: GradeRecord[];
  tahfizh: TahfizhRecord[];
  attendance: AttendanceRecord[];
  schedules: ScheduleSlot[];
  invoices: FinanceInvoice[];
  announcements: Announcement[];
}
