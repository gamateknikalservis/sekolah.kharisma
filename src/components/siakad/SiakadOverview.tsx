import type { SchoolDatabase, SiakadRole, SiakadTab } from '../../types';
import { formatDateId, formatRupiah } from '../../utils/format';

interface SiakadOverviewProps {
  db: SchoolDatabase;
  role: SiakadRole;
  activeStudentId: string;
  onNavigateTab: (tab: SiakadTab) => void;
}

export function SiakadOverview({
  db,
  role,
  activeStudentId,
  onNavigateTab,
}: SiakadOverviewProps) {
  const activeStudent = db.students.find((s) => s.id === activeStudentId) || db.students[0];

  if (role === 'wali' && activeStudent) {
    const studentGrades = db.grades.filter((g) => g.studentId === activeStudent.id);
    const avgScore =
      studentGrades.length > 0
        ? Math.round(
            studentGrades.reduce((sum, g) => sum + g.tugas * 0.3 + g.uts * 0.3 + g.uas * 0.4, 0) /
              studentGrades.length
          )
        : 0;
    const studentTahfizh = db.tahfizh.filter((t) => t.studentId === activeStudent.id);
    const studentInvoices = db.invoices.filter((i) => i.studentId === activeStudent.id);
    const unpaidAmount = studentInvoices
      .filter((i) => i.status !== 'Lunas')
      .reduce((sum, i) => sum + i.amount, 0);
    const progressPct = Math.min(
      100,
      Math.round((activeStudent.hafalanCurrentJuz / activeStudent.hafalanTargetJuz) * 100)
    );

    return (
      <div className="space-y-6">
        <div className="bg-white border border-[#E1E6DF] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-[#0F5238] tabular-nums">
              NIS {activeStudent.nis} · {activeStudent.className}
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#14211B] mt-1">
              {activeStudent.name}
            </h2>
            <p className="text-sm text-[#526059] mt-0.5">
              Wali Kelas: {activeStudent.homeroomTeacher}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigateTab('grades')}
              className="px-4 py-2 text-sm font-medium text-white bg-[#0F5238] rounded-md hover:bg-[#0B3F2B] cursor-pointer"
            >
              Lihat E-Rapor
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('finance')}
              className="px-4 py-2 text-sm font-medium text-[#14211B] border border-[#CBD3C8] rounded-md hover:border-[#0F5238] cursor-pointer"
            >
              Cek Tagihan SPP
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-[#E1E6DF] rounded-xl p-5">
            <p className="text-xs text-[#526059]">Rata-rata Nilai</p>
            <p className="font-display text-3xl font-semibold text-[#14211B] mt-1 tabular-nums">
              {avgScore || '-'}
            </p>
            <p className="text-xs text-[#738079] mt-1">{studentGrades.length} mata pelajaran</p>
          </div>
          <div className="bg-white border border-[#E1E6DF] rounded-xl p-5">
            <p className="text-xs text-[#526059]">Capaian Tahfizh</p>
            <p className="font-display text-3xl font-semibold text-[#0F5238] mt-1 tabular-nums">
              {activeStudent.hafalanCurrentJuz} Juz
            </p>
            <p className="text-xs text-[#738079] mt-1 tabular-nums">
              {progressPct}% dari target {activeStudent.hafalanTargetJuz} juz
            </p>
          </div>
          <div className="bg-white border border-[#E1E6DF] rounded-xl p-5">
            <p className="text-xs text-[#526059]">Catatan Setoran</p>
            <p className="font-display text-3xl font-semibold text-[#14211B] mt-1 tabular-nums">
              {studentTahfizh.length}
            </p>
            <p className="text-xs text-[#738079] mt-1">Riwayat mutaba’ah aktif</p>
          </div>
          <div className="bg-white border border-[#E1E6DF] rounded-xl p-5">
            <p className="text-xs text-[#526059]">Tagihan Belum Lunas</p>
            <p className="font-display text-2xl font-semibold text-[#14211B] mt-1 tabular-nums">
              {formatRupiah(unpaidAmount)}
            </p>
            <p className="text-xs text-[#738079] mt-1">
              {unpaidAmount === 0 ? 'Semua administrasi lunas' : 'Perlu konfirmasi pembayaran'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E1E6DF] rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-[#14211B]">Setoran Tahfizh Terbaru</h3>
              <button
                type="button"
                onClick={() => onNavigateTab('tahfizh')}
                className="text-xs font-medium text-[#0F5238] hover:underline cursor-pointer"
              >
                Lihat semua
              </button>
            </div>
            {studentTahfizh.length === 0 ? (
              <p className="text-sm text-[#526059]">Belum ada catatan setoran untuk siswa ini.</p>
            ) : (
              <div className="divide-y divide-[#E1E6DF]">
                {studentTahfizh.slice(0, 4).map((t) => (
                  <div key={t.id} className="py-3 flex items-center justify-between gap-4 text-sm">
                    <div>
                      <div className="font-medium text-[#14211B]">
                        {t.type} · QS. {t.surah} ({t.ayatRange})
                      </div>
                      <div className="text-xs text-[#526059]">
                        {formatDateId(t.date)} · {t.musyrif}
                      </div>
                    </div>
                    <span className="text-xs font-medium text-[#0F5238] whitespace-nowrap">
                      {t.quality}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white border border-[#E1E6DF] rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-[#14211B]">Pengumuman Sekolah</h3>
              <button
                type="button"
                onClick={() => onNavigateTab('announcements')}
                className="text-xs font-medium text-[#0F5238] hover:underline cursor-pointer"
              >
                Semua
              </button>
            </div>
            <div className="divide-y divide-[#E1E6DF]">
              {db.announcements.slice(0, 3).map((a) => (
                <div key={a.id} className="py-3">
                  <div className="text-xs text-[#526059]">
                    {a.category} · {formatDateId(a.date)}
                  </div>
                  <div className="text-sm font-medium text-[#14211B] mt-0.5">{a.title}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Admin & Guru overview
  const paudCount = db.students.filter((s) => s.jenjang === 'PAUD').length;
  const tkCount = db.students.filter((s) => s.jenjang === 'TK').length;
  const sdCount = db.students.filter((s) => s.jenjang === 'SD').length;
  const totalStudents = db.students.length || 1;
  const pendingPpdb = db.ppdb.filter(
    (p) => p.status === 'Menunggu Verifikasi' || p.status === 'Terjadwal Observasi'
  ).length;
  const paidInvoices = db.invoices
    .filter((i) => i.status === 'Lunas')
    .reduce((sum, i) => sum + i.amount, 0);
  const unpaidInvoices = db.invoices
    .filter((i) => i.status !== 'Lunas')
    .reduce((sum, i) => sum + i.amount, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E1E6DF] rounded-xl p-5">
          <p className="text-xs text-[#526059]">Total Siswa Terdata</p>
          <p className="font-display text-3xl font-semibold text-[#14211B] mt-1 tabular-nums">
            {db.students.length}
          </p>
          <p className="text-xs text-[#738079] mt-1 tabular-nums">
            PAUD {paudCount} · TK {tkCount} · SD {sdCount}
          </p>
        </div>
        <div className="bg-white border border-[#E1E6DF] rounded-xl p-5">
          <p className="text-xs text-[#526059]">Antrean PPDB Aktif</p>
          <p className="font-display text-3xl font-semibold text-[#0F5238] mt-1 tabular-nums">
            {pendingPpdb}
          </p>
          <p className="text-xs text-[#738079] mt-1 tabular-nums">
            dari {db.ppdb.length} total pendaftar
          </p>
        </div>
        <div className="bg-white border border-[#E1E6DF] rounded-xl p-5">
          <p className="text-xs text-[#526059]">Total Setoran Tahfizh</p>
          <p className="font-display text-3xl font-semibold text-[#14211B] mt-1 tabular-nums">
            {db.tahfizh.length}
          </p>
          <p className="text-xs text-[#738079] mt-1">Tercatat bulan ini</p>
        </div>
        <div className="bg-white border border-[#E1E6DF] rounded-xl p-5">
          <p className="text-xs text-[#526059]">Penerimaan SPP Lunas</p>
          <p className="font-display text-2xl font-semibold text-[#14211B] mt-1 tabular-nums">
            {formatRupiah(paidInvoices)}
          </p>
          <p className="text-xs text-[#738079] mt-1 tabular-nums">
            Piutang: {formatRupiah(unpaidInvoices)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Distribution + Recent PPDB */}
        <div className="lg:col-span-7 bg-white border border-[#E1E6DF] rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-[#14211B]">
              Pendaftar PPDB Terbaru
            </h3>
            {role === 'admin' && (
              <button
                type="button"
                onClick={() => onNavigateTab('ppdb')}
                className="text-xs font-medium text-[#0F5238] hover:underline cursor-pointer"
              >
                Kelola PPDB
              </button>
            )}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left min-w-[480px]">
              <thead>
                <tr className="border-b border-[#E1E6DF] text-xs font-medium text-[#526059]">
                  <th className="py-2.5 pr-3">Kode</th>
                  <th className="py-2.5 pr-3">Calon Siswa</th>
                  <th className="py-2.5 pr-3">Jenjang</th>
                  <th className="py-2.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E1E6DF]">
                {db.ppdb.slice(0, 5).map((p) => (
                  <tr key={p.id}>
                    <td className="py-3 pr-3 font-mono text-xs text-[#526059] tabular-nums">
                      {p.regCode}
                    </td>
                    <td className="py-3 pr-3 font-medium text-[#14211B]">{p.studentName}</td>
                    <td className="py-3 pr-3 text-[#526059]">{p.jenjang}</td>
                    <td className="py-3 text-right text-xs font-medium text-[#0F5238]">
                      {p.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Distribusi Jenjang */}
        <div className="lg:col-span-5 bg-white border border-[#E1E6DF] rounded-xl p-6 space-y-5">
          <h3 className="text-base font-semibold text-[#14211B]">Distribusi Siswa per Jenjang</h3>
          {[
            { label: 'PAUD Islam Tahfizh', count: paudCount, color: 'bg-[#9A6B16]' },
            { label: 'TK Islam Tahfizh', count: tkCount, color: 'bg-[#2C6E54]' },
            { label: 'SD Islam Tahfizh', count: sdCount, color: 'bg-[#0F5238]' },
          ].map((row) => (
            <div key={row.label} className="space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="text-[#14211B] font-medium">{row.label}</span>
                <span className="text-[#526059] font-mono tabular-nums">
                  {row.count} siswa ({Math.round((row.count / totalStudents) * 100)}%)
                </span>
              </div>
              <div className="h-2 bg-[#F1F4F0] rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${row.color}`}
                  style={{ width: `${Math.round((row.count / totalStudents) * 100)}%` }}
                />
              </div>
            </div>
          ))}

          <div className="pt-4 border-t border-[#E1E6DF]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-[#14211B]">Pengumuman Aktif</span>
              <button
                type="button"
                onClick={() => onNavigateTab('announcements')}
                className="text-xs font-medium text-[#0F5238] hover:underline cursor-pointer"
              >
                Kelola
              </button>
            </div>
            <div className="space-y-2">
              {db.announcements.slice(0, 2).map((ann) => (
                <div key={ann.id} className="text-xs text-[#526059]">
                  <span className="font-medium text-[#14211B]">{ann.title}</span> ·{' '}
                  {formatDateId(ann.date)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
