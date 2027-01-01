import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { NewsView } from './components/NewsView';
import { PpdbView } from './components/PpdbView';
import { ProfileView } from './components/ProfileView';
import { ProgramsView } from './components/ProgramsView';
import { PublicHome } from './components/PublicHome';
import { SiakadPortal } from './components/siakad/SiakadPortal';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { SCHOOL_INFO } from './data/content';
import { INITIAL_DB, loadDatabase, saveDatabase } from './data/seed';
import type {
  Announcement,
  AttendanceStatus,
  FinanceInvoice,
  GradeRecord,
  InvoiceStatus,
  Jenjang,
  MainView,
  PpdbRegistration,
  PpdbStatus,
  SchoolDatabase,
  SiakadTab,
  Student,
  TahfizhRecord,
} from './types';
import { defaultClassByJenjang, generateNis, getMonthlySpp } from './utils/format';

export default function App() {
  const [db, setDb] = useState<SchoolDatabase>(() => loadDatabase());
  const [activeView, setActiveView] = useState<MainView>('home');
  const [ppdbJenjang, setPpdbJenjang] = useState<Jenjang>('SD');
  const [siakadInitialTab, setSiakadInitialTab] = useState<SiakadTab>('overview');
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    saveDatabase(db);
  }, [db]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showNotice = (message: string) => setToast(message);

  const openPpdb = (jenjang?: Jenjang) => {
    if (jenjang) setPpdbJenjang(jenjang);
    setActiveView('ppdb');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSiakadTab = (tab: SiakadTab) => {
    setSiakadInitialTab(tab);
    setActiveView('siakad');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openNews = (articleId: string) => {
    setSelectedNewsId(articleId);
    setActiveView('berita');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- Integrated Handlers (PPDB <-> SIAKAD) ---
  const handleAddPpdb = (reg: PpdbRegistration) => {
    setDb((prev) => ({
      ...prev,
      ppdb: [reg, ...prev.ppdb],
    }));
    showNotice(`Pendaftaran ${reg.studentName} (${reg.regCode}) tersimpan dan masuk ke SIAKAD.`);
  };

  const handleUpdatePpdbStatus = (id: string, status: PpdbStatus, note: string) => {
    setDb((prev) => ({
      ...prev,
      ppdb: prev.ppdb.map((p) => (p.id === id ? { ...p, status, committeeNote: note } : p)),
    }));
    showNotice('Status verifikasi PPDB berhasil diperbarui.');
  };

  const handleMigratePpdb = (reg: PpdbRegistration) => {
    if (reg.migratedStudentId) return;
    const defaults = defaultClassByJenjang(reg.jenjang);
    const newStudentId = `stu-${Date.now()}`;
    const newStudent: Student = {
      id: newStudentId,
      nis: generateNis(reg.jenjang, db.students.length),
      nisn: reg.nisn || `019${String(Math.floor(1000000 + Math.random() * 8999999))}`,
      name: reg.studentName,
      gender: reg.gender,
      jenjang: reg.jenjang,
      className: defaults.className,
      homeroomTeacher: defaults.teacher,
      birthDate: reg.birthDate,
      parentName: reg.fatherName,
      parentPhone: reg.parentPhone,
      address: reg.address,
      hafalanTargetJuz: defaults.targetJuz,
      hafalanCurrentJuz: 0,
      status: 'Aktif',
      enrollmentYear: 2027,
    };
    const newInvoice: FinanceInvoice = {
      id: `inv-${Date.now()}`,
      invoiceNo: `INV-2027-${String(db.invoices.length + 101).padStart(4, '0')}`,
      studentId: newStudentId,
      title: `SPP Bulan Pertama (${reg.jenjang})`,
      category: 'SPP Bulanan',
      period: 'Juli 2027',
      dueDate: '2027-07-15',
      amount: getMonthlySpp(reg.jenjang),
      status: 'Belum Bayar',
    };

    setDb((prev) => ({
      ...prev,
      students: [newStudent, ...prev.students],
      invoices: [newInvoice, ...prev.invoices],
      ppdb: prev.ppdb.map((p) =>
        p.id === reg.id
          ? {
              ...p,
              status: 'Daftar Ulang',
              migratedStudentId: newStudentId,
              committeeNote: `Telah dimigrasikan ke Data Siswa dengan NIS ${newStudent.nis} (${newStudent.className}).`,
            }
          : p
      ),
    }));
    showNotice(`${reg.studentName} aktif di Data Siswa (NIS ${newStudent.nis}) beserta tagihan awal.`);
  };

  const handleAddStudent = (s: Student) => {
    setDb((prev) => ({ ...prev, students: [s, ...prev.students] }));
    showNotice(`Data siswa ${s.name} berhasil ditambahkan.`);
  };

  const handleDeleteStudent = (id: string) => {
    setDb((prev) => ({ ...prev, students: prev.students.filter((s) => s.id !== id) }));
    showNotice('Data siswa telah dihapus.');
  };

  const handleAddGrade = (g: GradeRecord) => {
    setDb((prev) => ({ ...prev, grades: [g, ...prev.grades] }));
    showNotice(`Nilai ${g.subject} berhasil disimpan ke E-Rapor.`);
  };

  const handleAddTahfizh = (r: TahfizhRecord, bumpJuz: boolean) => {
    setDb((prev) => ({
      ...prev,
      tahfizh: [r, ...prev.tahfizh],
      students: bumpJuz
        ? prev.students.map((s) =>
            s.id === r.studentId
              ? { ...s, hafalanCurrentJuz: Number((s.hafalanCurrentJuz + 0.1).toFixed(1)) }
              : s
          )
        : prev.students,
    }));
    showNotice(`Setoran ${r.type} QS. ${r.surah} berhasil dicatat.`);
  };

  const handleSetAttendance = (studentId: string, date: string, status: AttendanceStatus) => {
    const student = db.students.find((s) => s.id === studentId);
    setDb((prev) => {
      const idx = prev.attendance.findIndex(
        (a) => a.studentId === studentId && a.date === date
      );
      if (idx >= 0) {
        const next = [...prev.attendance];
        next[idx] = { ...next[idx], status };
        return { ...prev, attendance: next };
      }
      return {
        ...prev,
        attendance: [
          ...prev.attendance,
          {
            id: `att-${Date.now()}-${studentId}`,
            studentId,
            date,
            className: student?.className || '-',
            status,
            note: '',
          },
        ],
      };
    });
  };

  const handleUpdateInvoiceStatus = (id: string, status: InvoiceStatus, method?: string) => {
    setDb((prev) => ({
      ...prev,
      invoices: prev.invoices.map((inv) =>
        inv.id === id
          ? {
              ...inv,
              status,
              paymentMethod: method || inv.paymentMethod,
              paidAt: status === 'Lunas' ? new Date().toISOString().slice(0, 10) : inv.paidAt,
            }
          : inv
      ),
    }));
    showNotice(
      status === 'Lunas'
        ? 'Pembayaran berhasil ditandai Lunas.'
        : 'Konfirmasi pembayaran terkirim ke bendahara.'
    );
  };

  const handleAddInvoice = (inv: FinanceInvoice) => {
    setDb((prev) => ({ ...prev, invoices: [inv, ...prev.invoices] }));
    showNotice(`Tagihan ${inv.invoiceNo} berhasil diterbitkan.`);
  };

  const handleAddAnnouncement = (a: Announcement) => {
    setDb((prev) => ({ ...prev, announcements: [a, ...prev.announcements] }));
    showNotice('Pengumuman baru berhasil dipublikasikan.');
  };

  const handleDeleteAnnouncement = (id: string) => {
    setDb((prev) => ({ ...prev, announcements: prev.announcements.filter((a) => a.id !== id) }));
    showNotice('Pengumuman dihapus.');
  };

  const handleResetDemo = () => {
    setDb(INITIAL_DB);
    showNotice('Data sekolah dikembalikan ke contoh awal.');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9F7] text-[#14211B]">
      <Navbar
        activeView={activeView}
        onNavigate={(view) => {
          if (view === 'siakad') setSiakadInitialTab('overview');
          setActiveView(view);
        }}
        onStartPpdb={() => openPpdb()}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <PublicHome
            studentCount={db.students.length}
            ppdbCount={db.ppdb.length}
            onNavigate={setActiveView}
            onOpenPpdb={openPpdb}
            onOpenNews={openNews}
          />
        )}
        {activeView === 'profil' && (
          <ProfileView onNavigate={setActiveView} onOpenPpdb={() => openPpdb()} />
        )}
        {activeView === 'program' && <ProgramsView onOpenPpdb={openPpdb} />}
        {activeView === 'berita' && (
          <NewsView
            initialArticleId={selectedNewsId}
            onClearInitial={() => setSelectedNewsId(null)}
          />
        )}
        {activeView === 'ppdb' && (
          <PpdbView
            registrations={db.ppdb}
            initialJenjang={ppdbJenjang}
            onSubmitRegistration={handleAddPpdb}
            onOpenSiakadPpdb={() => openSiakadTab('ppdb')}
          />
        )}
        {activeView === 'siakad' && (
          <SiakadPortal
            key={siakadInitialTab}
            db={db}
            initialTab={siakadInitialTab}
            onAddStudent={handleAddStudent}
            onDeleteStudent={handleDeleteStudent}
            onUpdatePpdbStatus={handleUpdatePpdbStatus}
            onMigratePpdb={handleMigratePpdb}
            onAddGrade={handleAddGrade}
            onAddTahfizh={handleAddTahfizh}
            onSetAttendance={handleSetAttendance}
            onUpdateInvoiceStatus={handleUpdateInvoiceStatus}
            onAddInvoice={handleAddInvoice}
            onAddAnnouncement={handleAddAnnouncement}
            onDeleteAnnouncement={handleDeleteAnnouncement}
            onResetDemoData={handleResetDemo}
          />
        )}
      </main>

      {activeView !== 'siakad' && <Footer onNavigate={setActiveView} />}

      {/* Floating Direct WhatsApp Contact Button */}
      <a
        href={`${SCHOOL_INFO.whatsappLink}?text=${encodeURIComponent('Assalamu’alaikum, saya ingin mendapatkan informasi lebih lanjut mengenai Kharisma Qur’anic Global School.')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hubungi kami melalui WhatsApp"
        title={`Chat WhatsApp (${SCHOOL_INFO.phone})`}
        className="no-print fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-[#1DA851] text-white shadow-md hover:bg-[#178B42] transition-colors flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DA851] focus-visible:ring-offset-2"
      >
        <WhatsAppIcon className="w-6 h-6" />
      </a>

      {toast && (
        <div
          role="status"
          className="no-print fixed bottom-20 right-5 z-50 bg-[#14211B] text-white text-sm px-4 py-3 rounded-lg shadow-lg max-w-sm border border-[#2C4238]"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
