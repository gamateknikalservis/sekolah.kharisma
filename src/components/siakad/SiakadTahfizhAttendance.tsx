import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { AttendanceRecord, AttendanceStatus, SiakadRole, Student, TahfizhRecord } from '../../types';
import { formatDateId } from '../../utils/format';

interface SiakadTahfizhProps {
  students: Student[];
  records: TahfizhRecord[];
  role: SiakadRole;
  activeStudentId: string;
  onAddRecord: (r: TahfizhRecord, bumpJuz: boolean) => void;
}

export function SiakadTahfizh({
  students,
  records,
  role,
  activeStudentId,
  onAddRecord,
}: SiakadTahfizhProps) {
  const [studentId, setStudentId] = useState(activeStudentId || students[0]?.id || '');
  const [type, setType] = useState<TahfizhRecord['type']>('Ziyadah');
  const [juz, setJuz] = useState(30);
  const [surah, setSurah] = useState('An-Naba');
  const [ayatRange, setAyatRange] = useState('1 - 20');
  const [quality, setQuality] = useState<TahfizhRecord['quality']>('Mumtaz');
  const [musyrif, setMusyrif] = useState('Ustadz Luqman Hakim, Lc.');
  const [notes, setNotes] = useState('');
  const [bumpJuz, setBumpJuz] = useState(false);

  const visibleRecords =
    role === 'wali' ? records.filter((r) => r.studentId === activeStudentId) : records;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId || !surah.trim()) return;
    onAddRecord(
      {
        id: `thf-${Date.now()}`,
        studentId,
        date: new Date().toISOString().slice(0, 10),
        type,
        juz: Number(juz) || 30,
        surah: surah.trim(),
        ayatRange: ayatRange.trim() || '1 - 10',
        quality,
        musyrif: musyrif.trim() || 'Musyrif Halaqah',
        notes: notes.trim() || 'Setoran diterima dengan baik.',
      },
      bumpJuz
    );
    setNotes('');
    setBumpJuz(false);
  };

  return (
    <div className="space-y-6">
      {role !== 'wali' && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-[#E1E6DF] rounded-xl p-6 space-y-4"
        >
          <h3 className="text-base font-semibold text-[#14211B]">Catat Setoran Mutaba’ah Tahfizh</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="block">
              <span className="text-xs font-medium text-[#526059]">Siswa</span>
              <select
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md bg-white"
              >
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.hafalanCurrentJuz} juz)
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#526059]">Jenis Setoran</span>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as TahfizhRecord['type'])}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md bg-white"
              >
                <option value="Ziyadah">Ziyadah (Hafalan Baru)</option>
                <option value="Murajaah">Murajaah (Pengulangan)</option>
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#526059]">Juz</span>
              <input
                type="number"
                min={1}
                max={30}
                value={juz}
                onChange={(e) => setJuz(Number(e.target.value))}
                className="mt-1 w-full px-3 py-2 text-sm font-mono border border-[#CBD3C8] rounded-md"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#526059]">Predikat Kelancaran</span>
              <select
                value={quality}
                onChange={(e) => setQuality(e.target.value as TahfizhRecord['quality'])}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md bg-white"
              >
                <option value="Mumtaz">Mumtaz (Istimewa)</option>
                <option value="Jayyid Jiddan">Jayyid Jiddan (Sangat Baik)</option>
                <option value="Jayyid">Jayyid (Baik)</option>
                <option value="Maqbul">Maqbul (Cukup)</option>
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#526059]">Nama Surah</span>
              <input
                value={surah}
                onChange={(e) => setSurah(e.target.value)}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#526059]">Rentang Ayat</span>
              <input
                value={ayatRange}
                onChange={(e) => setAyatRange(e.target.value)}
                className="mt-1 w-full px-3 py-2 text-sm font-mono border border-[#CBD3C8] rounded-md"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#526059]">Musyrif</span>
              <input
                value={musyrif}
                onChange={(e) => setMusyrif(e.target.value)}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#526059]">Catatan Tajwid</span>
              <input
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Catatan singkat"
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md"
              />
            </label>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <label className="inline-flex items-center gap-2 text-xs text-[#526059] cursor-pointer">
              <input
                type="checkbox"
                checked={bumpJuz}
                onChange={(e) => setBumpJuz(e.target.checked)}
                className="accent-[#0F5238]"
              />
              <span>Tambahkan +0,1 juz ke progres hafalan siswa</span>
            </label>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#0F5238] rounded-md hover:bg-[#0B3F2B] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Simpan Setoran</span>
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-[#E1E6DF] rounded-xl overflow-x-auto">
        <table className="w-full text-sm text-left min-w-[720px]">
          <thead>
            <tr className="border-b border-[#E1E6DF] bg-[#F8F9F7] text-xs font-medium text-[#526059]">
              <th className="py-3 px-4">Tanggal</th>
              <th className="py-3 px-4">Nama Siswa</th>
              <th className="py-3 px-4">Jenis</th>
              <th className="py-3 px-4">Surah &amp; Ayat</th>
              <th className="py-3 px-4">Predikat</th>
              <th className="py-3 px-4">Musyrif &amp; Catatan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E1E6DF]">
            {visibleRecords.map((r) => {
              const s = students.find((st) => st.id === r.studentId);
              return (
                <tr key={r.id}>
                  <td className="py-3 px-4 text-xs text-[#526059] whitespace-nowrap">
                    {formatDateId(r.date)}
                  </td>
                  <td className="py-3 px-4 font-medium text-[#14211B]">{s?.name || '-'}</td>
                  <td className="py-3 px-4 text-xs text-[#526059]">{r.type}</td>
                  <td className="py-3 px-4 font-mono text-xs text-[#14211B] tabular-nums">
                    Juz {r.juz} · {r.surah} ({r.ayatRange})
                  </td>
                  <td className="py-3 px-4 text-xs font-semibold text-[#0F5238]">{r.quality}</td>
                  <td className="py-3 px-4 text-xs text-[#526059]">
                    <div className="text-[#14211B] font-medium">{r.musyrif}</div>
                    <div>{r.notes}</div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {visibleRecords.length === 0 && (
          <div className="p-8 text-center text-sm text-[#526059]">
            Belum ada catatan setoran tahfizh.
          </div>
        )}
      </div>
    </div>
  );
}

interface SiakadAttendanceProps {
  students: Student[];
  records: AttendanceRecord[];
  role: SiakadRole;
  activeStudentId: string;
  onSetAttendance: (studentId: string, date: string, status: AttendanceStatus) => void;
}

const ATT_OPTIONS: AttendanceStatus[] = ['Hadir', 'Sakit', 'Izin', 'Alpa'];

export function SiakadAttendance({
  students,
  records,
  role,
  activeStudentId,
  onSetAttendance,
}: SiakadAttendanceProps) {
  const [date, setDate] = useState('2027-01-18');

  const targetStudents =
    role === 'wali' ? students.filter((s) => s.id === activeStudentId) : students;

  const getStatus = (studentId: string): AttendanceStatus => {
    const found = records.find((r) => r.studentId === studentId && r.date === date);
    return found?.status || 'Hadir';
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-[#E1E6DF] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-[#14211B]">Presensi Harian Terpadu</h3>
          <p className="text-xs text-[#526059]">
            Perubahan kehadiran langsung tersimpan untuk tanggal yang dipilih.
          </p>
        </div>
        <label className="inline-flex items-center gap-2 text-xs font-medium text-[#526059]">
          <span>Tanggal:</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-3 py-1.5 text-sm border border-[#CBD3C8] rounded-md text-[#14211B]"
          />
        </label>
      </div>

      <div className="bg-white border border-[#E1E6DF] rounded-xl overflow-x-auto">
        <table className="w-full text-sm text-left min-w-[640px]">
          <thead>
            <tr className="border-b border-[#E1E6DF] bg-[#F8F9F7] text-xs font-medium text-[#526059]">
              <th className="py-3 px-4">NIS</th>
              <th className="py-3 px-4">Nama Siswa</th>
              <th className="py-3 px-4">Kelas</th>
              <th className="py-3 px-4 text-right">Status Kehadiran</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E1E6DF]">
            {targetStudents.map((s) => {
              const current = getStatus(s.id);
              return (
                <tr key={s.id}>
                  <td className="py-3 px-4 font-mono text-xs text-[#526059] tabular-nums">{s.nis}</td>
                  <td className="py-3 px-4 font-medium text-[#14211B]">{s.name}</td>
                  <td className="py-3 px-4 text-[#526059]">{s.className}</td>
                  <td className="py-3 px-4 text-right">
                    {role === 'wali' ? (
                      <span className="text-xs font-semibold text-[#0F5238]">{current}</span>
                    ) : (
                      <div className="inline-flex items-center gap-1 p-1 bg-[#F1F4F0] rounded-lg border border-[#E1E6DF]">
                        {ATT_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => onSetAttendance(s.id, date, opt)}
                            className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
                              current === opt
                                ? opt === 'Alpa'
                                  ? 'bg-[#9B1C1C] text-white'
                                  : opt === 'Sakit' || opt === 'Izin'
                                    ? 'bg-[#9A6B16] text-white'
                                    : 'bg-[#0F5238] text-white'
                                : 'text-[#526059] hover:text-[#14211B]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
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
