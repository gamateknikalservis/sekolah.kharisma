import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type {
  Announcement,
  FinanceInvoice,
  InvoiceStatus,
  Jenjang,
  ScheduleSlot,
  SiakadRole,
  Student,
} from '../../types';
import { formatDateId, formatRupiah } from '../../utils/format';

/* ---- JADWAL PELAJARAN ---- */
export function SiakadSchedule({ schedules }: { schedules: ScheduleSlot[] }) {
  const [jenjang, setJenjang] = useState<'ALL' | Jenjang>('SD');
  const days: ScheduleSlot['day'][] = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];

  const filtered =
    jenjang === 'ALL' ? schedules : schedules.filter((s) => s.jenjang === jenjang);

  return (
    <div className="space-y-5">
      <div className="bg-white border border-[#E1E6DF] rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-[#14211B]">Jadwal Pelajaran Mingguan</h3>
          <p className="text-xs text-[#526059]">Semester Ganjil–Genap Tahun Ajaran 2026/2027</p>
        </div>
        <div className="inline-flex items-center gap-1 p-1 bg-[#F1F4F0] border border-[#E1E6DF] rounded-lg">
          {(['PAUD', 'TK', 'SD', 'ALL'] as const).map((j) => (
            <button
              key={j}
              type="button"
              onClick={() => setJenjang(j)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                jenjang === j
                  ? 'bg-white text-[#0F5238] shadow-sm'
                  : 'text-[#526059] hover:text-[#14211B]'
              }`}
            >
              {j === 'ALL' ? 'Semua' : j}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {days.map((day) => {
          const daySlots = filtered.filter((s) => s.day === day);
          return (
            <div key={day} className="bg-white border border-[#E1E6DF] rounded-xl p-5">
              <h4 className="font-display text-lg font-semibold text-[#14211B] pb-3 border-b border-[#E1E6DF]">
                {day}
              </h4>
              {daySlots.length === 0 ? (
                <p className="text-xs text-[#738079] py-4">Tidak ada jadwal khusus untuk filter ini.</p>
              ) : (
                <div className="divide-y divide-[#E1E6DF]">
                  {daySlots.map((slot) => (
                    <div key={slot.id} className="py-3 space-y-0.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono text-[#0F5238] tabular-nums">{slot.time}</span>
                        <span className="text-[#738079]">{slot.className}</span>
                      </div>
                      <div className="text-sm font-medium text-[#14211B]">{slot.subject}</div>
                      <div className="text-xs text-[#526059]">
                        {slot.teacher} · {slot.room}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---- KEUANGAN & SPP ---- */
interface SiakadFinanceProps {
  students: Student[];
  invoices: FinanceInvoice[];
  role: SiakadRole;
  activeStudentId: string;
  onUpdateStatus: (id: string, status: InvoiceStatus, method?: string) => void;
  onAddInvoice: (inv: FinanceInvoice) => void;
}

export function SiakadFinance({
  students,
  invoices,
  role,
  activeStudentId,
  onUpdateStatus,
  onAddInvoice,
}: SiakadFinanceProps) {
  const [filter, setFilter] = useState<'ALL' | InvoiceStatus>('ALL');
  const [studentId, setStudentId] = useState(students[0]?.id || '');
  const [title, setTitle] = useState('SPP Bulanan Februari 2027');
  const [amount, setAmount] = useState(950000);
  const [dueDate, setDueDate] = useState('2027-02-25');

  const scoped =
    role === 'wali' ? invoices.filter((i) => i.studentId === activeStudentId) : invoices;
  const visible = filter === 'ALL' ? scoped : scoped.filter((i) => i.status === filter);

  const totalPaid = scoped
    .filter((i) => i.status === 'Lunas')
    .reduce((sum, i) => sum + i.amount, 0);
  const totalOutstanding = scoped
    .filter((i) => i.status !== 'Lunas')
    .reduce((sum, i) => sum + i.amount, 0);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId || !title.trim()) return;
    onAddInvoice({
      id: `inv-${Date.now()}`,
      invoiceNo: `INV-2027-${String(invoices.length + 101).padStart(4, '0')}`,
      studentId,
      title: title.trim(),
      category: 'SPP Bulanan',
      period: 'Februari 2027',
      dueDate,
      amount: Number(amount) || 0,
      status: 'Belum Bayar',
    });
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white border border-[#E1E6DF] rounded-xl p-5">
          <p className="text-xs text-[#526059]">Total Pembayaran Lunas</p>
          <p className="font-display text-2xl font-semibold text-[#0F5238] mt-1 tabular-nums">
            {formatRupiah(totalPaid)}
          </p>
        </div>
        <div className="bg-white border border-[#E1E6DF] rounded-xl p-5">
          <p className="text-xs text-[#526059]">Total Menunggu Pembayaran / Verifikasi</p>
          <p className="font-display text-2xl font-semibold text-[#14211B] mt-1 tabular-nums">
            {formatRupiah(totalOutstanding)}
          </p>
        </div>
      </div>

      {role === 'admin' && (
        <form
          onSubmit={handleCreate}
          className="bg-white border border-[#E1E6DF] rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
        >
          <label className="block">
            <span className="text-xs font-medium text-[#526059]">Siswa</span>
            <select
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md bg-white"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block lg:col-span-2">
            <span className="text-xs font-medium text-[#526059]">Nama Tagihan</span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md"
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-[#526059]">Nominal (Rp)</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="mt-1 w-full px-3 py-2 text-sm font-mono border border-[#CBD3C8] rounded-md"
            />
          </label>
          <div className="flex gap-2">
            <input
              type="hidden"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#0F5238] rounded-md hover:bg-[#0B3F2B] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Terbitkan</span>
            </button>
          </div>
        </form>
      )}

      <div className="flex flex-wrap gap-1 p-1 bg-[#F1F4F0] border border-[#E1E6DF] rounded-lg w-fit">
        {(['ALL', 'Lunas', 'Menunggu Konfirmasi', 'Belum Bayar'] as const).map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilter(st)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
              filter === st
                ? 'bg-white text-[#0F5238] shadow-sm'
                : 'text-[#526059] hover:text-[#14211B]'
            }`}
          >
            {st === 'ALL' ? 'Semua' : st}
          </button>
        ))}
      </div>

      <div className="bg-white border border-[#E1E6DF] rounded-xl overflow-x-auto">
        <table className="w-full text-sm text-left min-w-[740px]">
          <thead>
            <tr className="border-b border-[#E1E6DF] bg-[#F8F9F7] text-xs font-medium text-[#526059]">
              <th className="py-3 px-4">No. Tagihan</th>
              <th className="py-3 px-4">Siswa &amp; Keterangan</th>
              <th className="py-3 px-4">Jatuh Tempo</th>
              <th className="py-3 px-4 text-right">Nominal</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Tindakan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E1E6DF] tabular-nums">
            {visible.map((inv) => {
              const s = students.find((st) => st.id === inv.studentId);
              return (
                <tr key={inv.id}>
                  <td className="py-3 px-4 font-mono text-xs text-[#526059]">{inv.invoiceNo}</td>
                  <td className="py-3 px-4">
                    <div className="font-medium text-[#14211B]">{inv.title}</div>
                    <div className="text-xs text-[#738079]">{s?.name || '-'} · {inv.category}</div>
                  </td>
                  <td className="py-3 px-4 text-xs text-[#526059]">{formatDateId(inv.dueDate)}</td>
                  <td className="py-3 px-4 text-right font-semibold text-[#14211B]">
                    {formatRupiah(inv.amount)}
                  </td>
                  <td className="py-3 px-4 text-xs font-medium">
                    <span
                      className={
                        inv.status === 'Lunas'
                          ? 'text-[#0F5238]'
                          : inv.status === 'Menunggu Konfirmasi'
                            ? 'text-[#9A6B16]'
                            : 'text-[#9B1C1C]'
                      }
                    >
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    {inv.status === 'Lunas' ? (
                      <span className="text-xs text-[#738079]">
                        {inv.paidAt ? formatDateId(inv.paidAt) : 'Terverifikasi'}
                      </span>
                    ) : role === 'wali' ? (
                      inv.status === 'Belum Bayar' ? (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateStatus(inv.id, 'Menunggu Konfirmasi', 'Transfer Bank BSI')
                          }
                          className="px-3 py-1.5 text-xs font-medium text-[#0F5238] border border-[#0F5238] rounded-md hover:bg-[#E9F2EE] cursor-pointer"
                        >
                          Konfirmasi Bayar
                        </button>
                      ) : (
                        <span className="text-xs text-[#9A6B16]">Diverifikasi bendahara</span>
                      )
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateStatus(inv.id, 'Lunas', inv.paymentMethod || 'Transfer BSI')
                        }
                        className="px-3 py-1.5 text-xs font-medium text-white bg-[#0F5238] rounded-md hover:bg-[#0B3F2B] cursor-pointer"
                      >
                        Tandai Lunas
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---- PENGUMUMAN AKADEMIK ---- */
interface SiakadAnnouncementsProps {
  announcements: Announcement[];
  role: SiakadRole;
  onAdd: (a: Announcement) => void;
  onDelete: (id: string) => void;
}

export function SiakadAnnouncements({
  announcements,
  role,
  onAdd,
  onDelete,
}: SiakadAnnouncementsProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Announcement['category']>('Akademik');
  const [target, setTarget] = useState<Announcement['target']>('Semua');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onAdd({
      id: `ann-${Date.now()}`,
      title: title.trim(),
      category,
      target,
      date: new Date().toISOString().slice(0, 10),
      author: role === 'admin' ? 'Tata Usaha Kharisma' : 'Tim Akademik',
      content: content.trim(),
    });
    setTitle('');
    setContent('');
  };

  return (
    <div className="space-y-6">
      {role !== 'wali' && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-[#E1E6DF] rounded-xl p-6 space-y-4"
        >
          <h3 className="text-base font-semibold text-[#14211B]">Terbitkan Pengumuman Baru</h3>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <label className="block sm:col-span-2">
              <span className="text-xs font-medium text-[#526059]">Judul Pengumuman</span>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Jadwal Penilaian Tengah Semester"
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#526059]">Kategori</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Announcement['category'])}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md bg-white"
              >
                <option value="Akademik">Akademik</option>
                <option value="Tahfizh">Tahfizh</option>
                <option value="PPDB">PPDB</option>
                <option value="Kegiatan">Kegiatan</option>
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#526059]">Tujuan</span>
              <select
                value={target}
                onChange={(e) => setTarget(e.target.value as Announcement['target'])}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md bg-white"
              >
                <option value="Semua">Semua</option>
                <option value="Wali Murid">Wali Murid</option>
                <option value="PAUD">PAUD</option>
                <option value="TK">TK</option>
                <option value="SD">SD</option>
              </select>
            </label>
            <label className="block sm:col-span-4">
              <span className="text-xs font-medium text-[#526059]">Isi Pengumuman</span>
              <textarea
                required
                rows={2}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md"
              />
            </label>
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-[#0F5238] rounded-md hover:bg-[#0B3F2B] cursor-pointer"
            >
              Publikasikan
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {announcements.map((ann) => (
          <article key={ann.id} className="bg-white border border-[#E1E6DF] rounded-xl p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs text-[#526059]">
                  {ann.category} · Untuk {ann.target} · {formatDateId(ann.date)} · {ann.author}
                </div>
                <h4 className="font-display text-xl font-semibold text-[#14211B] mt-1">
                  {ann.title}
                </h4>
              </div>
              {role === 'admin' && (
                <button
                  type="button"
                  onClick={() => onDelete(ann.id)}
                  aria-label="Hapus pengumuman"
                  className="p-1.5 text-[#738079] hover:text-[#9B1C1C] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
            <p className="text-sm text-[#35443D] leading-relaxed mt-2">{ann.content}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
