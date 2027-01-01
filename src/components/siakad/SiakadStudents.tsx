import { useState } from 'react';
import { Plus, Search, Trash2, X } from 'lucide-react';
import type { Jenjang, SiakadRole, Student } from '../../types';
import { defaultClassByJenjang, generateNis } from '../../utils/format';

interface SiakadStudentsProps {
  students: Student[];
  role: SiakadRole;
  onAddStudent: (s: Student) => void;
  onDeleteStudent: (id: string) => void;
}

export function SiakadStudents({
  students,
  role,
  onAddStudent,
  onDeleteStudent,
}: SiakadStudentsProps) {
  const [query, setQuery] = useState('');
  const [jenjangFilter, setJenjangFilter] = useState<'ALL' | Jenjang>('ALL');
  const [showAdd, setShowAdd] = useState(false);

  const [name, setName] = useState('');
  const [nisn, setNisn] = useState('');
  const [gender, setGender] = useState<Student['gender']>('Laki-laki');
  const [jenjang, setJenjang] = useState<Jenjang>('SD');
  const [className, setClassName] = useState('1A Al-Kindi');
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [address, setAddress] = useState('');

  const filtered = students.filter((s) => {
    const matchJenjang = jenjangFilter === 'ALL' || s.jenjang === jenjangFilter;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.nis.toLowerCase().includes(q) ||
      s.className.toLowerCase().includes(q);
    return matchJenjang && matchQ;
  });

  const handleJenjangChange = (j: Jenjang) => {
    setJenjang(j);
    setClassName(defaultClassByJenjang(j).className);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !parentName.trim()) return;
    const defaults = defaultClassByJenjang(jenjang);
    const newStudent: Student = {
      id: `stu-${Date.now()}`,
      nis: generateNis(jenjang, students.length),
      nisn: nisn.trim() || `019${String(Math.floor(1000000 + Math.random() * 8999999))}`,
      name: name.trim(),
      gender,
      jenjang,
      className: className.trim() || defaults.className,
      homeroomTeacher: defaults.teacher,
      birthDate: '2019-05-12',
      parentName: parentName.trim(),
      parentPhone: parentPhone.trim() || '-',
      address: address.trim() || 'Kudus, Jawa Tengah',
      hafalanTargetJuz: defaults.targetJuz,
      hafalanCurrentJuz: 0,
      status: 'Aktif',
      enrollmentYear: 2027,
    };
    onAddStudent(newStudent);
    setShowAdd(false);
    setName('');
    setNisn('');
    setParentName('');
    setParentPhone('');
    setAddress('');
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-[#E1E6DF] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="w-4 h-4 text-[#738079] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama, NIS, atau kelas..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
            />
          </div>
          <div className="inline-flex items-center gap-1 p-1 bg-[#F1F4F0] rounded-lg border border-[#E1E6DF]">
            {(['ALL', 'PAUD', 'TK', 'SD'] as const).map((j) => (
              <button
                key={j}
                type="button"
                onClick={() => setJenjangFilter(j)}
                className={`px-3 py-1 text-xs font-medium rounded-md cursor-pointer ${
                  jenjangFilter === j
                    ? 'bg-white text-[#0F5238] shadow-sm'
                    : 'text-[#526059] hover:text-[#14211B]'
                }`}
              >
                {j === 'ALL' ? 'Semua' : j}
              </button>
            ))}
          </div>
        </div>

        {role === 'admin' && (
          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#0F5238] rounded-md hover:bg-[#0B3F2B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Siswa</span>
          </button>
        )}
      </div>

      <div className="bg-white border border-[#E1E6DF] rounded-xl overflow-x-auto">
        <table className="w-full text-sm text-left min-w-[780px]">
          <thead>
            <tr className="border-b border-[#E1E6DF] bg-[#F8F9F7] text-xs font-medium text-[#526059]">
              <th className="py-3 px-4">NIS</th>
              <th className="py-3 px-4">Nama Siswa</th>
              <th className="py-3 px-4">Jenjang / Kelas</th>
              <th className="py-3 px-4">Wali Murid</th>
              <th className="py-3 px-4 text-right">Hafalan</th>
              <th className="py-3 px-4">Status</th>
              {role === 'admin' && <th className="py-3 px-4 text-right">Aksi</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E1E6DF]">
            {filtered.map((s) => (
              <tr key={s.id} className="hover:bg-[#F8F9F7]/70">
                <td className="py-3 px-4 font-mono text-xs text-[#526059] tabular-nums">{s.nis}</td>
                <td className="py-3 px-4">
                  <div className="font-medium text-[#14211B]">{s.name}</div>
                  <div className="text-xs text-[#738079] font-mono tabular-nums">NISN {s.nisn}</div>
                </td>
                <td className="py-3 px-4">
                  <div className="text-[#14211B]">{s.className}</div>
                  <div className="text-xs text-[#738079]">{s.jenjang} · {s.homeroomTeacher}</div>
                </td>
                <td className="py-3 px-4">
                  <div className="text-[#14211B]">{s.parentName}</div>
                  <div className="text-xs text-[#738079] font-mono tabular-nums">{s.parentPhone}</div>
                </td>
                <td className="py-3 px-4 text-right font-mono text-xs text-[#0F5238] tabular-nums">
                  {s.hafalanCurrentJuz} / {s.hafalanTargetJuz} Juz
                </td>
                <td className="py-3 px-4 text-xs font-medium text-[#0F5238]">{s.status}</td>
                {role === 'admin' && (
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => onDeleteStudent(s.id)}
                      aria-label={`Hapus ${s.name}`}
                      className="p-1.5 text-[#738079] hover:text-[#9B1C1C] rounded-md cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="p-8 text-center text-sm text-[#526059]">
            Tidak ada data siswa yang sesuai pencarian.
          </div>
        )}
      </div>

      {showAdd && (
        <div
          className="fixed inset-0 z-50 bg-[#14211B]/50 flex items-center justify-center p-4"
          onClick={() => setShowAdd(false)}
        >
          <form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl border border-[#E1E6DF] w-full max-w-lg p-6 space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E1E6DF]">
              <h3 className="font-display text-xl font-semibold text-[#14211B]">
                Tambah Data Siswa Baru
              </h3>
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="p-1 text-[#526059] hover:text-[#14211B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block sm:col-span-2">
                <span className="text-xs font-medium text-[#526059]">Nama Lengkap *</span>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-[#526059]">Jenjang</span>
                <select
                  value={jenjang}
                  onChange={(e) => handleJenjangChange(e.target.value as Jenjang)}
                  className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md"
                >
                  <option value="PAUD">PAUD Islam Tahfizh</option>
                  <option value="TK">TK Islam Tahfizh</option>
                  <option value="SD">SD Islam Tahfizh</option>
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-medium text-[#526059]">Kelas</span>
                <input
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-[#526059]">Jenis Kelamin</span>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as Student['gender'])}
                  className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md"
                >
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-medium text-[#526059]">NISN (Opsional)</span>
                <input
                  value={nisn}
                  onChange={(e) => setNisn(e.target.value)}
                  className="mt-1 w-full px-3 py-2 text-sm font-mono border border-[#CBD3C8] rounded-md"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-[#526059]">Nama Orang Tua *</span>
                <input
                  required
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-[#526059]">No. WhatsApp</span>
                <input
                  value={parentPhone}
                  onChange={(e) => setParentPhone(e.target.value)}
                  className="mt-1 w-full px-3 py-2 text-sm font-mono border border-[#CBD3C8] rounded-md"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-xs font-medium text-[#526059]">Alamat</span>
                <input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD3C8] rounded-md"
                />
              </label>
            </div>
            <div className="pt-3 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="px-4 py-2 text-sm text-[#526059] border border-[#CBD3C8] rounded-md cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-[#0F5238] rounded-md hover:bg-[#0B3F2B] cursor-pointer"
              >
                Simpan Siswa
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
