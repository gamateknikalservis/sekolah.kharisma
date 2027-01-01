import { useEffect, useState } from 'react';
import { Check, Printer, Search, ArrowRight } from 'lucide-react';
import { FOUNDATION_INFO, JENJANG_PROGRAMS, SCHOOL_INFO } from '../data/content';
import type { Jenjang, PpdbRegistration } from '../types';
import { formatDateId, formatRupiah, generateRegCode } from '../utils/format';

interface PpdbViewProps {
  registrations: PpdbRegistration[];
  initialJenjang?: Jenjang;
  onSubmitRegistration: (reg: PpdbRegistration) => void;
  onOpenSiakadPpdb: () => void;
}

type PpdbTab = 'form' | 'status' | 'guide';

const STATUS_STEPS = [
  'Menunggu Verifikasi',
  'Terjadwal Observasi',
  'Diterima',
  'Daftar Ulang',
] as const;

export function PpdbView({
  registrations,
  initialJenjang = 'SD',
  onSubmitRegistration,
  onOpenSiakadPpdb,
}: PpdbViewProps) {
  const [tab, setTab] = useState<PpdbTab>('form');
  const [jenjang, setJenjang] = useState<Jenjang>(initialJenjang);
  const [wave, setWave] = useState<PpdbRegistration['wave']>('Gelombang 1');
  const [studentName, setStudentName] = useState('');
  const [nik, setNik] = useState('');
  const [nisn, setNisn] = useState('');
  const [gender, setGender] = useState<PpdbRegistration['gender']>('Laki-laki');
  const [birthPlace, setBirthPlace] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [previousSchool, setPreviousSchool] = useState('');
  const [currentHafalan, setCurrentHafalan] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [motherName, setMotherName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [parentJob, setParentJob] = useState('');
  const [address, setAddress] = useState('');
  const [observationDate, setObservationDate] = useState('2027-02-13');
  const [observationSession, setObservationSession] =
    useState<PpdbRegistration['observationSession']>('08.30 - 10.00');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedReg, setSubmittedReg] = useState<PpdbRegistration | null>(null);

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setJenjang(initialJenjang);
  }, [initialJenjang]);

  const selectedProgram =
    JENJANG_PROGRAMS.find((p) => p.code === jenjang) || JENJANG_PROGRAMS[1];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!studentName.trim() || !birthDate || !fatherName.trim() || !motherName.trim()) {
      setErrorMsg('Mohon lengkapi nama calon siswa, tanggal lahir, dan nama kedua orang tua.');
      return;
    }
    if (parentPhone.replace(/\D/g, '').length < 9) {
      setErrorMsg('Nomor WhatsApp orang tua tidak valid. Minimal 9 digit angka.');
      return;
    }
    if (parentEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(parentEmail.trim())) {
      setErrorMsg('Format alamat email orang tua belum sesuai.');
      return;
    }
    if (!address.trim()) {
      setErrorMsg('Mohon isi alamat domisili lengkap.');
      return;
    }

    const newReg: PpdbRegistration = {
      id: `ppdb-${Date.now()}`,
      regCode: generateRegCode(registrations),
      createdAt: new Date().toISOString(),
      academicYear: SCHOOL_INFO.academicYear,
      wave,
      jenjang,
      studentName: studentName.trim(),
      nik: nik.trim(),
      nisn: nisn.trim(),
      gender,
      birthPlace: birthPlace.trim() || 'Kudus',
      birthDate,
      previousSchool: previousSchool.trim() || '-',
      currentHafalan: currentHafalan.trim() || 'Belum ada hafalan',
      fatherName: fatherName.trim(),
      motherName: motherName.trim(),
      parentPhone: parentPhone.trim(),
      parentEmail: parentEmail.trim(),
      parentJob: parentJob.trim() || '-',
      address: address.trim(),
      observationDate,
      observationSession,
      status: 'Menunggu Verifikasi',
      committeeNote:
        'Formulir pendaftaran berhasil diterima oleh sistem. Panitia akan memverifikasi data dan mengirimkan konfirmasi jadwal observasi melalui WhatsApp.',
    };

    onSubmitRegistration(newReg);
    setSubmittedReg(newReg);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setSubmittedReg(null);
    setStudentName('');
    setNik('');
    setNisn('');
    setBirthPlace('');
    setBirthDate('');
    setPreviousSchool('');
    setCurrentHafalan('');
    setFatherName('');
    setMotherName('');
    setParentPhone('');
    setParentEmail('');
    setParentJob('');
    setAddress('');
    setErrorMsg('');
  };

  const matchedRegistrations = searchQuery.trim()
    ? registrations.filter((r) => {
        const q = searchQuery.trim().toLowerCase();
        return (
          r.regCode.toLowerCase().includes(q) ||
          r.studentName.toLowerCase().includes(q) ||
          r.parentPhone.toLowerCase().includes(q)
        );
      })
    : registrations.slice(0, 3);

  const stepIndex = (status: PpdbRegistration['status']) => {
    if (status === 'Cadangan') return 2;
    const idx = STATUS_STEPS.indexOf(status as (typeof STATUS_STEPS)[number]);
    return idx === -1 ? 0 : idx;
  };

  return (
    <div className="bg-[#F8F9F7] min-h-[75vh]">
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 pt-10 pb-16">
        <div className="no-print flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-[#0F5238] mb-2">
              Penerimaan Peserta Didik Baru · Tahun Ajaran {SCHOOL_INFO.academicYear}
            </p>
            <h1 className="font-display text-4xl font-semibold text-[#14211B] leading-tight">
              Pendaftaran online Kharisma
            </h1>
          </div>

          {/* Interactive Tabs */}
          <div
            role="tablist"
            className="inline-flex items-center gap-1 p-1 bg-[#F1F4F0] border border-[#E1E6DF] rounded-lg self-start overflow-x-auto max-w-full"
          >
            {[
              { id: 'form' as const, label: 'Formulir Pendaftaran' },
              { id: 'status' as const, label: 'Cek Status' },
              { id: 'guide' as const, label: 'Alur & Biaya' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                onClick={() => setTab(item.id)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tab === item.id
                    ? 'bg-white text-[#0F5238] shadow-sm'
                    : 'text-[#526059] hover:text-[#14211B]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* TAB 1: FORMULIR */}
        {tab === 'form' && (
          <>
            {submittedReg ? (
              <div className="print-container bg-white border border-[#E1E6DF] rounded-2xl p-6 md:p-10 max-w-3xl mx-auto">
                <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#E1E6DF]">
                  <div className="flex items-start gap-4">
                    <img
                      src={FOUNDATION_INFO.logo}
                      alt="Logo Yayasan As'ariyah"
                      className="w-14 h-14 object-contain shrink-0 rounded-md bg-white"
                    />
                    <div>
                      <p className="text-xs font-mono text-[#0F5238] mb-1">
                        {FOUNDATION_INFO.name} · {SCHOOL_INFO.fullName}
                      </p>
                      <h2 className="font-display text-3xl font-semibold text-[#14211B]">
                        Pendaftaran berhasil dicatat
                      </h2>
                      <p className="text-sm text-[#526059] mt-2">
                        Simpan kode registrasi di bawah ini untuk memantau status seleksi dan jadwal
                        observasi secara berkala.
                      </p>
                    </div>
                  </div>
                  <div className="w-11 h-11 rounded-full bg-[#E9F2EE] text-[#0F5238] flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5" />
                  </div>
                </div>

                <div className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-6 border-b border-[#E1E6DF]">
                  <div>
                    <span className="text-xs text-[#738079]">Kode Registrasi</span>
                    <div className="font-mono text-2xl font-semibold text-[#0F5238] mt-1 tabular-nums">
                      {submittedReg.regCode}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-[#738079]">Status Seleksi</span>
                    <div className="text-base font-semibold text-[#14211B] mt-1">
                      {submittedReg.status}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-[#738079]">Nama Calon Siswa</span>
                    <div className="text-sm font-medium text-[#14211B] mt-0.5">
                      {submittedReg.studentName}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-[#738079]">Jenjang &amp; Gelombang</span>
                    <div className="text-sm font-medium text-[#14211B] mt-0.5">
                      {submittedReg.jenjang} · {submittedReg.wave}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-[#738079]">Jadwal Observasi Pilihan</span>
                    <div className="text-sm font-medium text-[#14211B] mt-0.5 tabular-nums">
                      {formatDateId(submittedReg.observationDate)} ({submittedReg.observationSession} WIB)
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-[#738079]">Kontak Orang Tua</span>
                    <div className="text-sm font-medium text-[#14211B] mt-0.5 tabular-nums">
                      {submittedReg.fatherName} · {submittedReg.parentPhone}
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-xs text-[#738079]">Biaya Formulir &amp; Observasi</span>
                    <div className="text-sm font-semibold text-[#14211B] mt-0.5 tabular-nums">
                      {formatRupiah(selectedProgram.fees.registration)} (Transfer ke Bank Syariah Indonesia 7120-9900-45 a.n. Yayasan Pendidikan Kharisma)
                    </div>
                  </div>
                </div>

                <div className="no-print pt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0F5238] rounded-md hover:bg-[#0B3F2B] cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Cetak Bukti Pendaftaran</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery(submittedReg.regCode);
                      setTab('status');
                    }}
                    className="px-4 py-2.5 text-sm font-medium text-[#14211B] border border-[#CBD3C8] rounded-md hover:border-[#0F5238] cursor-pointer"
                  >
                    Cek Status Pendaftaran
                  </button>
                  <button
                    type="button"
                    onClick={onOpenSiakadPpdb}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#0F5238] hover:underline cursor-pointer"
                  >
                    <span>Lihat di Panel Verifikasi SIAKAD</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="ml-auto text-sm text-[#526059] hover:text-[#14211B] cursor-pointer"
                  >
                    Daftar siswa lain
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <form
                  onSubmit={handleSubmit}
                  className="lg:col-span-8 bg-white border border-[#E1E6DF] rounded-2xl p-6 md:p-8 space-y-8"
                >
                  {errorMsg && (
                    <div
                      role="alert"
                      className="p-4 rounded-lg bg-[#FDF2F2] border border-[#F2CCCC] text-sm text-[#9B1C1C]"
                    >
                      {errorMsg}
                    </div>
                  )}

                  {/* Section 1: Jenjang */}
                  <div className="space-y-4">
                    <h2 className="font-display text-xl font-semibold text-[#14211B]">
                      01. Pilihan Jenjang &amp; Gelombang
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {JENJANG_PROGRAMS.map((prog) => {
                        const active = jenjang === prog.code;
                        return (
                          <button
                            key={prog.code}
                            type="button"
                            onClick={() => setJenjang(prog.code)}
                            className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                              active
                                ? 'border-[#0F5238] bg-[#E9F2EE]/60'
                                : 'border-[#E1E6DF] bg-white hover:border-[#CBD3C8]'
                            }`}
                          >
                            <div className="text-sm font-semibold text-[#14211B]">
                              {prog.code} Kharisma
                            </div>
                            <div className="text-xs text-[#526059] mt-0.5">{prog.ageRange}</div>
                            <div className="text-xs font-mono text-[#0F5238] mt-2 tabular-nums">
                              Target {prog.targetHafalan}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <label className="block">
                        <span className="text-xs font-medium text-[#526059]">Gelombang Pendaftaran</span>
                        <select
                          value={wave}
                          onChange={(e) => setWave(e.target.value as PpdbRegistration['wave'])}
                          className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
                        >
                          <option value="Gelombang 1">Gelombang 1 (Jan–Mar 2027)</option>
                          <option value="Gelombang 2">Gelombang 2 (Apr–Jun 2027)</option>
                          <option value="Pindahan">Jalur Pindahan / Mutasi</option>
                        </select>
                      </label>
                      <label className="block">
                        <span className="text-xs font-medium text-[#526059]">Riwayat / Target Hafalan Saat Ini</span>
                        <input
                          type="text"
                          value={currentHafalan}
                          onChange={(e) => setCurrentHafalan(e.target.value)}
                          placeholder="Contoh: Juz 30 (An-Nas s.d. An-Naba)"
                          className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Section 2: Biodata Siswa */}
                  <div className="space-y-4 pt-6 border-t border-[#E1E6DF]">
                    <h2 className="font-display text-xl font-semibold text-[#14211B]">
                      02. Biodata Calon Siswa
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block sm:col-span-2">
                        <span className="text-xs font-medium text-[#526059]">Nama Lengkap Calon Siswa *</span>
                        <input
                          type="text"
                          required
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          placeholder="Sesuai Akta Kelahiran"
                          className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
                        />
                      </label>
                      <label className="block">
                        <span className="text-xs font-medium text-[#526059]">Jenis Kelamin *</span>
                        <select
                          value={gender}
                          onChange={(e) => setGender(e.target.value as PpdbRegistration['gender'])}
                          className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
                        >
                          <option value="Laki-laki">Laki-laki</option>
                          <option value="Perempuan">Perempuan</option>
                        </select>
                      </label>
                      <label className="block">
                        <span className="text-xs font-medium text-[#526059]">Asal Sekolah</span>
                        <input
                          type="text"
                          value={previousSchool}
                          onChange={(e) => setPreviousSchool(e.target.value)}
                          placeholder="Contoh: TK Islam / SDIT"
                          className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
                        />
                      </label>
                      <label className="block">
                        <span className="text-xs font-medium text-[#526059]">Tempat Lahir</span>
                        <input
                          type="text"
                          value={birthPlace}
                          onChange={(e) => setBirthPlace(e.target.value)}
                          placeholder="Contoh: Kudus"
                          className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
                        />
                      </label>
                      <label className="block">
                        <span className="text-xs font-medium text-[#526059]">Tanggal Lahir *</span>
                        <input
                          type="date"
                          required
                          value={birthDate}
                          onChange={(e) => setBirthDate(e.target.value)}
                          className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
                        />
                      </label>
                      <label className="block">
                        <span className="text-xs font-medium text-[#526059]">NIK (Opsional)</span>
                        <input
                          type="text"
                          value={nik}
                          onChange={(e) => setNik(e.target.value)}
                          placeholder="16 digit NIK siswa"
                          className="mt-1.5 w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
                        />
                      </label>
                      <label className="block">
                        <span className="text-xs font-medium text-[#526059]">NISN (Jika sudah memiliki)</span>
                        <input
                          type="text"
                          value={nisn}
                          onChange={(e) => setNisn(e.target.value)}
                          placeholder="10 digit NISN"
                          className="mt-1.5 w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Section 3: Data Orang Tua */}
                  <div className="space-y-4 pt-6 border-t border-[#E1E6DF]">
                    <h2 className="font-display text-xl font-semibold text-[#14211B]">
                      03. Data Orang Tua / Wali &amp; Domisili
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="text-xs font-medium text-[#526059]">Nama Lengkap Ayah *</span>
                        <input
                          type="text"
                          required
                          value={fatherName}
                          onChange={(e) => setFatherName(e.target.value)}
                          className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
                        />
                      </label>
                      <label className="block">
                        <span className="text-xs font-medium text-[#526059]">Nama Lengkap Ibu *</span>
                        <input
                          type="text"
                          required
                          value={motherName}
                          onChange={(e) => setMotherName(e.target.value)}
                          className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
                        />
                      </label>
                      <label className="block">
                        <span className="text-xs font-medium text-[#526059]">Nomor WhatsApp Aktif *</span>
                        <input
                          type="tel"
                          required
                          value={parentPhone}
                          onChange={(e) => setParentPhone(e.target.value)}
                          placeholder="08xxxxxxxxxx"
                          className="mt-1.5 w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
                        />
                      </label>
                      <label className="block">
                        <span className="text-xs font-medium text-[#526059]">Email Orang Tua</span>
                        <input
                          type="email"
                          value={parentEmail}
                          onChange={(e) => setParentEmail(e.target.value)}
                          placeholder="nama@email.id"
                          className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
                        />
                      </label>
                      <label className="block sm:col-span-2">
                        <span className="text-xs font-medium text-[#526059]">Pekerjaan Orang Tua</span>
                        <input
                          type="text"
                          value={parentJob}
                          onChange={(e) => setParentJob(e.target.value)}
                          placeholder="Contoh: Pegawai Negeri / Wirausaha / Karyawan Swasta"
                          className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
                        />
                      </label>
                      <label className="block sm:col-span-2">
                        <span className="text-xs font-medium text-[#526059]">Alamat Domisili Lengkap *</span>
                        <textarea
                          required
                          rows={2}
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, kecamatan, kota"
                          className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Section 4: Jadwal Observasi */}
                  <div className="space-y-4 pt-6 border-t border-[#E1E6DF]">
                    <h2 className="font-display text-xl font-semibold text-[#14211B]">
                      04. Pilihan Jadwal Observasi &amp; Wawancara
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="text-xs font-medium text-[#526059]">Tanggal Observasi</span>
                        <input
                          type="date"
                          value={observationDate}
                          onChange={(e) => setObservationDate(e.target.value)}
                          className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
                        />
                      </label>
                      <label className="block">
                        <span className="text-xs font-medium text-[#526059]">Sesi Kehadiran</span>
                        <select
                          value={observationSession}
                          onChange={(e) =>
                            setObservationSession(
                              e.target.value as PpdbRegistration['observationSession']
                            )
                          }
                          className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
                        >
                          <option value="08.30 - 10.00">Sesi 1 · 08.30 - 10.00 WIB</option>
                          <option value="10.30 - 12.00">Sesi 2 · 10.30 - 12.00 WIB</option>
                          <option value="13.30 - 15.00">Sesi 3 · 13.30 - 15.00 WIB</option>
                        </select>
                      </label>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#E1E6DF]">
                    <p className="text-xs text-[#526059]">
                      Data pendaftaran langsung terintegrasi ke menu PPDB pada Sistem Informasi
                      Akademik (SIAKAD).
                    </p>
                    <button
                      type="submit"
                      className="px-6 py-3 text-sm font-medium text-white bg-[#0F5238] rounded-md hover:bg-[#0B3F2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Kirim Formulir Pendaftaran
                    </button>
                  </div>
                </form>

                {/* Sticky Fee Summary */}
                <aside className="lg:col-span-4 bg-white border border-[#E1E6DF] rounded-2xl p-6 space-y-5 lg:sticky lg:top-24">
                  <div>
                    <p className="text-xs text-[#526059]">Ringkasan Pilihan</p>
                    <h3 className="font-display text-2xl font-semibold text-[#14211B] mt-1">
                      {selectedProgram.name}
                    </h3>
                    <p className="text-sm text-[#0F5238] mt-1">{selectedProgram.targetHafalan}</p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-[#E1E6DF] text-sm tabular-nums">
                    <div className="flex justify-between">
                      <span className="text-[#526059]">Formulir &amp; Observasi</span>
                      <span className="font-semibold text-[#14211B]">
                        {formatRupiah(selectedProgram.fees.registration)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#526059]">Infaq Pengembangan</span>
                      <span className="font-medium text-[#14211B]">
                        {formatRupiah(selectedProgram.fees.development)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#526059]">Seragam &amp; Buku</span>
                      <span className="font-medium text-[#14211B]">
                        {formatRupiah(selectedProgram.fees.uniformBooks)}
                      </span>
                    </div>
                    <div className="flex justify-between pt-3 border-t border-[#E1E6DF]">
                      <span className="text-[#526059]">SPP Bulanan</span>
                      <span className="font-semibold text-[#0F5238]">
                        {formatRupiah(selectedProgram.fees.monthlySpp)}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E1E6DF] text-xs text-[#526059] space-y-1.5 leading-relaxed">
                    <p className="font-medium text-[#14211B]">Dokumen yang dibawa saat observasi:</p>
                    <p>— Fotokopi Akta Kelahiran &amp; Kartu Keluarga</p>
                    <p>— Pas foto siswa 3×4 (2 lembar)</p>
                    <p>— Bukti registrasi digital dari laman ini</p>
                  </div>
                </aside>
              </div>
            )}
          </>
        )}

        {/* TAB 2: CEK STATUS */}
        {tab === 'status' && (
          <div className="space-y-6 max-w-4xl">
            <div className="bg-white border border-[#E1E6DF] rounded-xl p-6">
              <label className="block text-sm font-medium text-[#14211B] mb-2">
                Cari berdasarkan Kode Registrasi, Nama Siswa, atau No. WhatsApp
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#738079] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Contoh: KHR-2027-0101 atau Fathan"
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
                />
              </div>
              <p className="text-xs text-[#738079] mt-2">
                Menampilkan {matchedRegistrations.length} dari {registrations.length} total data
                pendaftar tersimpan.
              </p>
            </div>

            {matchedRegistrations.length === 0 ? (
              <div className="bg-white border border-[#E1E6DF] rounded-xl p-10 text-center text-sm text-[#526059]">
                Data pendaftaran tidak ditemukan. Periksa kembali kode registrasi atau nama siswa.
              </div>
            ) : (
              <div className="space-y-4">
                {matchedRegistrations.map((reg) => {
                  const currentStep = stepIndex(reg.status);
                  return (
                    <article
                      key={reg.id}
                      className="bg-white border border-[#E1E6DF] rounded-xl p-6"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E1E6DF]">
                        <div>
                          <div className="text-xs font-mono text-[#0F5238] tabular-nums">
                            {reg.regCode} · {reg.jenjang} · {reg.wave}
                          </div>
                          <h3 className="font-display text-2xl font-semibold text-[#14211B] mt-0.5">
                            {reg.studentName}
                          </h3>
                        </div>
                        <div className="text-sm font-semibold text-[#0F5238]">
                          Status: {reg.status}
                        </div>
                      </div>

                      {/* 4-Step Progress Bar */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-5">
                        {STATUS_STEPS.map((label, idx) => {
                          const done = idx <= currentStep;
                          return (
                            <div key={label} className="space-y-1.5">
                              <div
                                className={`h-1.5 rounded-full ${
                                  done ? 'bg-[#0F5238]' : 'bg-[#E1E6DF]'
                                }`}
                              />
                              <p
                                className={`text-xs ${
                                  done ? 'font-medium text-[#14211B]' : 'text-[#738079]'
                                }`}
                              >
                                {idx + 1}. {label}
                              </p>
                            </div>
                          );
                        })}
                      </div>

                      <div className="pt-4 border-t border-[#E1E6DF] grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-xs text-[#738079]">Jadwal Observasi</span>
                          <p className="font-medium text-[#14211B] mt-0.5 tabular-nums">
                            {formatDateId(reg.observationDate)} · {reg.observationSession}
                          </p>
                        </div>
                        <div className="md:col-span-2">
                          <span className="text-xs text-[#738079]">Catatan Panitia</span>
                          <p className="text-[#35443D] mt-0.5 leading-relaxed">
                            {reg.committeeNote}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: ALUR & BIAYA */}
        {tab === 'guide' && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  step: '01',
                  title: 'Isi Formulir Online',
                  desc: 'Lengkapi biodata calon siswa, kontak orang tua, dan pilih sesi observasi untuk mendapatkan kode registrasi.',
                },
                {
                  step: '02',
                  title: 'Verifikasi Berkas',
                  desc: 'Panitia PPDB memeriksa kelengkapan formulir dan mengonfirmasi jadwal kehadiran melalui WhatsApp.',
                },
                {
                  step: '03',
                  title: 'Observasi & Wawancara',
                  desc: 'Asesmen kesiapan anak, pengenalan bacaan Qur’an, serta dialog visi pendidikan bersama orang tua.',
                },
                {
                  step: '04',
                  title: 'Pengumuman & SIAKAD',
                  desc: 'Siswa diterima otomatis dimigrasikan ke akun SIAKAD lengkap dengan NIS dan jadwal kegiatan perdana.',
                },
              ].map((item) => (
                <div key={item.step} className="bg-white border border-[#E1E6DF] rounded-xl p-6">
                  <div className="font-mono text-sm text-[#0F5238] mb-2">{item.step}</div>
                  <h3 className="font-display text-xl font-semibold text-[#14211B] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#526059] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="bg-white border border-[#E1E6DF] rounded-xl overflow-x-auto">
              <table className="w-full text-sm text-left min-w-[640px]">
                <thead>
                  <tr className="bg-[#F8F9F7] border-b border-[#E1E6DF] text-xs font-medium text-[#526059]">
                    <th className="py-3.5 px-5">Jenjang</th>
                    <th className="py-3.5 px-5 text-right">Formulir</th>
                    <th className="py-3.5 px-5 text-right">Infaq Pengembangan</th>
                    <th className="py-3.5 px-5 text-right">Seragam &amp; Buku</th>
                    <th className="py-3.5 px-5 text-right">SPP / Bulan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E1E6DF] tabular-nums">
                  {JENJANG_PROGRAMS.map((p) => (
                    <tr key={p.code}>
                      <td className="py-4 px-5">
                        <div className="font-semibold text-[#14211B]">{p.name}</div>
                        <div className="text-xs text-[#526059]">{p.targetHafalan}</div>
                      </td>
                      <td className="py-4 px-5 text-right">{formatRupiah(p.fees.registration)}</td>
                      <td className="py-4 px-5 text-right">{formatRupiah(p.fees.development)}</td>
                      <td className="py-4 px-5 text-right">{formatRupiah(p.fees.uniformBooks)}</td>
                      <td className="py-4 px-5 text-right font-semibold text-[#0F5238]">
                        {formatRupiah(p.fees.monthlySpp)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
