import { useState } from 'react';
import { Plus, Printer } from 'lucide-react';
import { FOUNDATION_INFO, SCHOOL_INFO } from '../../data/content';
import type { GradeRecord, SiakadRole, Student } from '../../types';
import { calcFinalScore, getPredicate } from '../../utils/format';

interface SiakadAcademicProps {
  students: Student[];
  grades: GradeRecord[];
  role: SiakadRole;
  activeStudentId: string;
  onAddGrade: (g: GradeRecord) => void;
}

export function SiakadAcademic({
  students,
  grades,
  role,
  activeStudentId,
  onAddGrade,
}: SiakadAcademicProps) {
  const [selectedId, setSelectedId] = useState<string>(activeStudentId || students[0]?.id || '');
  const [subject, setSubject] = useState('Matematika (Cambridge)');
  const [teacher, setTeacher] = useState('Ustadz Farhan Hidayat, S.Pd.');
  const [tugas, setTugas] = useState(88);
  const [uts, setUts] = useState(85);
  const [uas, setUas] = useState(90);
  const [note, setNote] = useState('');

  const effectiveStudentId = role === 'wali' ? activeStudentId : selectedId;
  const student = students.find((s) => s.id === effectiveStudentId) || students[0];
  const studentGrades = student ? grades.filter((g) => g.studentId === student.id) : [];

  const averageScore =
    studentGrades.length > 0
      ? Math.round(
          studentGrades.reduce((sum, g) => sum + calcFinalScore(g.tugas, g.uts, g.uas), 0) /
            studentGrades.length
        )
      : 0;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!student || !subject.trim()) return;
    onAddGrade({
      id: `grd-${Date.now()}`,
      studentId: student.id,
      semester: 'Ganjil 2026/2027',
      subject: subject.trim(),
      teacher: teacher.trim() || student.homeroomTeacher,
      tugas: Math.min(100, Math.max(0, Number(tugas) || 0)),
      uts: Math.min(100, Math.max(0, Number(uts) || 0)),
      uas: Math.min(100, Math.max(0, Number(uas) || 0)),
      note: note.trim() || 'Perkembangan belajar baik dan konsisten.',
    });
    setNote('');
  };

  if (!student) {
    return (
      <div className="bg-white border border-[#E1E6DF] rounded-xl p-8 text-sm text-[#526059]">
        Belum ada data siswa tersedia.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="no-print bg-white border border-[#E1E6DF] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {role !== 'wali' && (
            <select
              aria-label="Pilih siswa"
              value={effectiveStudentId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="px-3.5 py-2 text-sm bg-white border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.className})
                </option>
              ))}
            </select>
          )}
          {role === 'wali' && (
            <span className="text-sm font-medium text-[#14211B]">
              E-Rapor {student.name} · {student.className}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#0F5238] rounded-md hover:bg-[#0B3F2B] whitespace-nowrap cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>Cetak E-Rapor</span>
        </button>
      </div>

      {/* Printable Report Card */}
      <div className="print-container bg-white border border-[#E1E6DF] rounded-xl p-6 md:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E1E6DF]">
          <div className="flex items-start gap-4">
            <img
              src={FOUNDATION_INFO.logo}
              alt="Logo Yayasan As'ariyah"
              className="w-14 h-14 object-contain shrink-0 bg-white rounded-md"
            />
            <div>
              <p className="text-xs font-mono text-[#0F5238]">
                {FOUNDATION_INFO.name} · Laporan Hasil Belajar Semester Ganjil 2026/2027
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#14211B] mt-1">
                {SCHOOL_INFO.fullName}
              </h2>
              <p className="text-xs text-[#526059] mt-0.5">{SCHOOL_INFO.address}</p>
            </div>
          </div>
          <div className="text-sm sm:text-right tabular-nums">
            <div className="font-semibold text-[#14211B]">{student.name}</div>
            <div className="text-xs text-[#526059]">
              NIS {student.nis} · {student.className}
            </div>
            <div className="text-xs text-[#526059]">
              Capaian Tahfizh: {student.hafalanCurrentJuz} / {student.hafalanTargetJuz} Juz
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left min-w-[600px]">
            <thead>
              <tr className="border-b border-[#E1E6DF] text-xs font-medium text-[#526059]">
                <th className="py-3 pr-4">Mata Pelajaran</th>
                <th className="py-3 px-3 text-right">Tugas (30%)</th>
                <th className="py-3 px-3 text-right">UTS (30%)</th>
                <th className="py-3 px-3 text-right">UAS (40%)</th>
                <th className="py-3 px-3 text-right">Nilai Akhir</th>
                <th className="py-3 pl-4">Predikat &amp; Catatan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E1E6DF] tabular-nums">
              {studentGrades.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-[#526059]">
                    Belum ada nilai yang diinput untuk siswa ini.
                  </td>
                </tr>
              ) : (
                studentGrades.map((g) => {
                  const finalScore = calcFinalScore(g.tugas, g.uts, g.uas);
                  const pred = getPredicate(finalScore);
                  return (
                    <tr key={g.id}>
                      <td className="py-3.5 pr-4">
                        <div className="font-medium text-[#14211B]">{g.subject}</div>
                        <div className="text-xs text-[#738079]">{g.teacher}</div>
                      </td>
                      <td className="py-3.5 px-3 text-right">{g.tugas}</td>
                      <td className="py-3.5 px-3 text-right">{g.uts}</td>
                      <td className="py-3.5 px-3 text-right">{g.uas}</td>
                      <td className="py-3.5 px-3 text-right font-semibold text-[#0F5238]">
                        {finalScore}
                      </td>
                      <td className="py-3.5 pl-4">
                        <div className="text-xs font-semibold text-[#14211B]">
                          {pred.letter} · {pred.label}
                        </div>
                        <div className="text-xs text-[#526059]">{g.note}</div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="pt-4 border-t border-[#E1E6DF] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
          <div className="tabular-nums">
            <span className="text-[#526059]">Rata-rata Nilai Akhir: </span>
            <strong className="text-[#0F5238] text-base">
              {averageScore || '-'} {averageScore ? `(${getPredicate(averageScore).label})` : ''}
            </strong>
          </div>
          <div className="text-xs text-[#526059]">
            Wali Kelas: <strong className="text-[#14211B]">{student.homeroomTeacher}</strong>
          </div>
        </div>
      </div>

      {/* Input Nilai (Admin / Guru) */}
      {role !== 'wali' && (
        <form
          onSubmit={handleAdd}
          className="no-print bg-white border border-[#E1E6DF] rounded-xl p-6 space-y-4"
        >
          <h3 className="text-base font-semibold text-[#14211B]">Input Nilai Mata Pelajaran</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            <label className="block lg:col-span-2">
              <span className="text-xs font-medium text-[#526059]">Mata Pelajaran</span>
              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md"
              />
            </label>
            <label className="block lg:col-span-1">
              <span className="text-xs font-medium text-[#526059]">Tugas</span>
              <input
                type="number"
                min={0}
                max={100}
                value={tugas}
                onChange={(e) => setTugas(Number(e.target.value))}
                className="mt-1 w-full px-3 py-2 text-sm font-mono border border-[#CBD3C8] rounded-md"
              />
            </label>
            <label className="block lg:col-span-1">
              <span className="text-xs font-medium text-[#526059]">UTS</span>
              <input
                type="number"
                min={0}
                max={100}
                value={uts}
                onChange={(e) => setUts(Number(e.target.value))}
                className="mt-1 w-full px-3 py-2 text-sm font-mono border border-[#CBD3C8] rounded-md"
              />
            </label>
            <label className="block lg:col-span-1">
              <span className="text-xs font-medium text-[#526059]">UAS</span>
              <input
                type="number"
                min={0}
                max={100}
                value={uas}
                onChange={(e) => setUas(Number(e.target.value))}
                className="mt-1 w-full px-3 py-2 text-sm font-mono border border-[#CBD3C8] rounded-md"
              />
            </label>
            <label className="block lg:col-span-1">
              <span className="text-xs font-medium text-[#526059]">Pengajar</span>
              <input
                value={teacher}
                onChange={(e) => setTeacher(e.target.value)}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md"
              />
            </label>
            <label className="block sm:col-span-2 lg:col-span-5">
              <span className="text-xs font-medium text-[#526059]">Catatan Perkembangan Guru</span>
              <input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Contoh: Sangat aktif bertanya dan teliti dalam tugas proyek."
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md"
              />
            </label>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#0F5238] rounded-md hover:bg-[#0B3F2B] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Simpan</span>
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
