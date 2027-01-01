import { useState } from 'react';
import {
  BookOpen,
  Calendar,
  ClipboardCheck,
  CreditCard,
  FileSpreadsheet,
  LayoutDashboard,
  Megaphone,
  Menu,
  RotateCcw,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { FOUNDATION_INFO } from '../../data/content';
import type {
  Announcement,
  AttendanceStatus,
  FinanceInvoice,
  GradeRecord,
  InvoiceStatus,
  PpdbRegistration,
  PpdbStatus,
  SchoolDatabase,
  SiakadRole,
  SiakadTab,
  Student,
  TahfizhRecord,
} from '../../types';
import { SiakadOverview } from './SiakadOverview';
import { SiakadStudents } from './SiakadStudents';
import { SiakadPpdb } from './SiakadPpdb';
import { SiakadAcademic } from './SiakadAcademic';
import { SiakadAttendance, SiakadTahfizh } from './SiakadTahfizhAttendance';
import { SiakadAnnouncements, SiakadFinance, SiakadSchedule } from './SiakadOps';

interface SiakadPortalProps {
  db: SchoolDatabase;
  initialTab?: SiakadTab;
  onAddStudent: (s: Student) => void;
  onDeleteStudent: (id: string) => void;
  onUpdatePpdbStatus: (id: string, status: PpdbStatus, note: string) => void;
  onMigratePpdb: (reg: PpdbRegistration) => void;
  onAddGrade: (g: GradeRecord) => void;
  onAddTahfizh: (r: TahfizhRecord, bumpJuz: boolean) => void;
  onSetAttendance: (studentId: string, date: string, status: AttendanceStatus) => void;
  onUpdateInvoiceStatus: (id: string, status: InvoiceStatus, method?: string) => void;
  onAddInvoice: (inv: FinanceInvoice) => void;
  onAddAnnouncement: (a: Announcement) => void;
  onDeleteAnnouncement: (id: string) => void;
  onResetDemoData: () => void;
}

const MENU_ITEMS: {
  id: SiakadTab;
  label: string;
  icon: typeof LayoutDashboard;
  roles: SiakadRole[];
}[] = [
  { id: 'overview', label: 'Ringkasan', icon: LayoutDashboard, roles: ['admin', 'guru', 'wali'] },
  { id: 'ppdb', label: 'Verifikasi PPDB', icon: UserPlus, roles: ['admin'] },
  { id: 'students', label: 'Data Siswa', icon: Users, roles: ['admin', 'guru'] },
  { id: 'grades', label: 'Nilai & E-Rapor', icon: FileSpreadsheet, roles: ['admin', 'guru', 'wali'] },
  { id: 'tahfizh', label: 'Mutaba’ah Tahfizh', icon: BookOpen, roles: ['admin', 'guru', 'wali'] },
  { id: 'attendance', label: 'Presensi Harian', icon: ClipboardCheck, roles: ['admin', 'guru', 'wali'] },
  { id: 'schedule', label: 'Jadwal Pelajaran', icon: Calendar, roles: ['admin', 'guru', 'wali'] },
  { id: 'finance', label: 'Keuangan & SPP', icon: CreditCard, roles: ['admin', 'wali'] },
  { id: 'announcements', label: 'Pengumuman', icon: Megaphone, roles: ['admin', 'guru', 'wali'] },
];

export function SiakadPortal({
  db,
  initialTab = 'overview',
  onAddStudent,
  onDeleteStudent,
  onUpdatePpdbStatus,
  onMigratePpdb,
  onAddGrade,
  onAddTahfizh,
  onSetAttendance,
  onUpdateInvoiceStatus,
  onAddInvoice,
  onAddAnnouncement,
  onDeleteAnnouncement,
  onResetDemoData,
}: SiakadPortalProps) {
  const [role, setRole] = useState<SiakadRole>('admin');
  const [tab, setTab] = useState<SiakadTab>(initialTab);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeStudentId, setActiveStudentId] = useState<string>(db.students[0]?.id || '');

  const visibleMenu = MENU_ITEMS.filter((item) => item.roles.includes(role));
  const currentMenu = visibleMenu.find((m) => m.id === tab) || visibleMenu[0];

  const handleRoleChange = (nextRole: SiakadRole) => {
    setRole(nextRole);
    const allowed = MENU_ITEMS.filter((m) => m.roles.includes(nextRole));
    if (!allowed.some((m) => m.id === tab)) {
      setTab('overview');
    }
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-5 border-b border-[#E1E6DF]">
        <div className="flex items-center gap-3">
          <img
            src={FOUNDATION_INFO.logo}
            alt="Logo Yayasan As'ariyah"
            className="w-10 h-10 object-contain shrink-0 rounded-md bg-white"
          />
          <div className="min-w-0">
            <div className="text-[11px] font-mono text-[#0F5238] truncate">
              {FOUNDATION_INFO.name}
            </div>
            <div className="font-display text-lg font-semibold text-[#14211B] leading-tight">
              Portal SIAKAD
            </div>
          </div>
        </div>
        <label className="block mt-4">
          <span className="text-[11px] font-medium text-[#738079]">Peran Akses</span>
          <select
            value={role}
            onChange={(e) => handleRoleChange(e.target.value as SiakadRole)}
            className="mt-1 w-full px-2.5 py-2 text-xs font-medium bg-[#F8F9F7] border border-[#CBD3C8] rounded-md text-[#14211B]"
          >
            <option value="admin">Admin / Tata Usaha</option>
            <option value="guru">Guru / Musyrif</option>
            <option value="wali">Siswa / Wali Murid</option>
          </select>
        </label>

        {role === 'wali' && (
          <label className="block mt-3">
            <span className="text-[11px] font-medium text-[#738079]">Akun Siswa</span>
            <select
              value={activeStudentId}
              onChange={(e) => setActiveStudentId(e.target.value)}
              className="mt-1 w-full px-2.5 py-2 text-xs bg-white border border-[#CBD3C8] rounded-md text-[#14211B]"
            >
              {db.students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {visibleMenu.map((item) => {
          const Icon = item.icon;
          const active = currentMenu.id === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-md transition-colors cursor-pointer ${
                active
                  ? 'bg-[#E9F2EE] text-[#0F5238] font-semibold'
                  : 'text-[#526059] hover:bg-[#F1F4F0] hover:text-[#14211B] font-medium'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
              {item.id === 'ppdb' && db.ppdb.length > 0 && (
                <span className="ml-auto font-mono text-[11px] text-[#0F5238] tabular-nums">
                  {db.ppdb.length}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#E1E6DF]">
        <button
          type="button"
          onClick={onResetDemoData}
          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#526059] border border-[#CBD3C8] rounded-md hover:text-[#14211B] hover:border-[#0F5238] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Data Awal</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="bg-[#F8F9F7] min-h-[calc(100vh-72px)]">
      <div className="max-w-[1440px] mx-auto flex">
        {/* Desktop Sidebar */}
        <aside className="no-print hidden lg:block w-[260px] shrink-0 bg-white border-r border-[#E1E6DF] min-h-[calc(100vh-72px)] sticky top-[72px] h-[calc(100vh-72px)]">
          {renderSidebarContent()}
        </aside>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="no-print fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-[#14211B]/50"
              onClick={() => setMobileMenuOpen(false)}
            />
            <aside className="relative w-[270px] bg-white h-full z-10 border-r border-[#E1E6DF]">
              <button
                type="button"
                aria-label="Tutup menu SIAKAD"
                onClick={() => setMobileMenuOpen(false)}
                className="absolute top-4 right-4 p-1.5 text-[#526059] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              {renderSidebarContent()}
            </aside>
          </div>
        )}

        {/* Main Workspace Viewport */}
        <div className="flex-1 min-w-0 p-5 md:p-8 space-y-6">
          <div className="no-print flex items-center justify-between gap-4 pb-4 border-b border-[#E1E6DF]">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Buka menu SIAKAD"
                className="lg:hidden p-2 bg-white border border-[#E1E6DF] rounded-md text-[#14211B] cursor-pointer"
              >
                <Menu className="w-4 h-4" />
              </button>
              <div className="min-w-0">
                <p className="text-xs text-[#526059] truncate">
                  SIAKAD /{' '}
                  {role === 'admin'
                    ? 'Admin Tata Usaha'
                    : role === 'guru'
                      ? 'Guru & Musyrif'
                      : 'Wali Murid'}
                </p>
                <h1 className="font-display text-2xl md:text-3xl font-semibold text-[#14211B] truncate">
                  {currentMenu.label}
                </h1>
              </div>
            </div>
            <div className="hidden sm:block text-xs text-[#526059] whitespace-nowrap">
              Tahun Ajaran 2026/2027 · Genap
            </div>
          </div>

          {currentMenu.id === 'overview' && (
            <SiakadOverview
              db={db}
              role={role}
              activeStudentId={activeStudentId}
              onNavigateTab={setTab}
            />
          )}
          {currentMenu.id === 'students' && (
            <SiakadStudents
              students={db.students}
              role={role}
              onAddStudent={onAddStudent}
              onDeleteStudent={onDeleteStudent}
            />
          )}
          {currentMenu.id === 'ppdb' && (
            <SiakadPpdb
              registrations={db.ppdb}
              onUpdateStatus={onUpdatePpdbStatus}
              onMigrateToStudent={onMigratePpdb}
            />
          )}
          {currentMenu.id === 'grades' && (
            <SiakadAcademic
              students={db.students}
              grades={db.grades}
              role={role}
              activeStudentId={activeStudentId}
              onAddGrade={onAddGrade}
            />
          )}
          {currentMenu.id === 'tahfizh' && (
            <SiakadTahfizh
              students={db.students}
              records={db.tahfizh}
              role={role}
              activeStudentId={activeStudentId}
              onAddRecord={onAddTahfizh}
            />
          )}
          {currentMenu.id === 'attendance' && (
            <SiakadAttendance
              students={db.students}
              records={db.attendance}
              role={role}
              activeStudentId={activeStudentId}
              onSetAttendance={onSetAttendance}
            />
          )}
          {currentMenu.id === 'schedule' && <SiakadSchedule schedules={db.schedules} />}
          {currentMenu.id === 'finance' && (
            <SiakadFinance
              students={db.students}
              invoices={db.invoices}
              role={role}
              activeStudentId={activeStudentId}
              onUpdateStatus={onUpdateInvoiceStatus}
              onAddInvoice={onAddInvoice}
            />
          )}
          {currentMenu.id === 'announcements' && (
            <SiakadAnnouncements
              announcements={db.announcements}
              role={role}
              onAdd={onAddAnnouncement}
              onDelete={onDeleteAnnouncement}
            />
          )}
        </div>
      </div>
    </div>
  );
}
