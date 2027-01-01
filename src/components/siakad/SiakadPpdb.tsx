import { useState } from 'react';
import { UserCheck } from 'lucide-react';
import type { PpdbRegistration, PpdbStatus } from '../../types';
import { formatDateId } from '../../utils/format';

interface SiakadPpdbProps {
  registrations: PpdbRegistration[];
  onUpdateStatus: (id: string, status: PpdbStatus, note: string) => void;
  onMigrateToStudent: (reg: PpdbRegistration) => void;
}

const ALL_STATUSES: PpdbStatus[] = [
  'Menunggu Verifikasi',
  'Terjadwal Observasi',
  'Diterima',
  'Daftar Ulang',
  'Cadangan',
];

export function SiakadPpdb({
  registrations,
  onUpdateStatus,
  onMigrateToStudent,
}: SiakadPpdbProps) {
  const [filter, setFilter] = useState<'ALL' | PpdbStatus>('ALL');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  const filtered =
    filter === 'ALL'
      ? registrations
      : registrations.filter((r) => r.status === filter);

  return (
    <div className="space-y-5">
      <div className="bg-white border border-[#E1E6DF] rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <p className="text-sm text-[#526059]">
          Seluruh formulir dari portal PPDB online masuk otomatis ke sini. Calon siswa berstatus{' '}
          <strong className="text-[#14211B]">Diterima</strong> dapat langsung dimigrasikan menjadi
          siswa aktif beserta NIS dan tagihan SPP awal.
        </p>
        <div className="flex flex-wrap gap-1 p-1 bg-[#F1F4F0] border border-[#E1E6DF] rounded-lg shrink-0">
          {(['ALL', ...ALL_STATUSES] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
                filter === st
                  ? 'bg-white text-[#0F5238] shadow-sm'
                  : 'text-[#526059] hover:text-[#14211B]'
              }`}
            >
              {st === 'ALL' ? `Semua (${registrations.length})` : st}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white border border-[#E1E6DF] rounded-xl p-10 text-center text-sm text-[#526059]">
            Belum ada pendaftar pada filter status ini.
          </div>
        ) : (
          filtered.map((reg) => (
            <article key={reg.id} className="bg-white border border-[#E1E6DF] rounded-xl p-5 space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono text-[#0F5238] tabular-nums">
                    {reg.regCode} · {reg.jenjang} · {reg.wave}
                  </div>
                  <h3 className="text-lg font-semibold text-[#14211B] mt-0.5">{reg.studentName}</h3>
                  <p className="text-xs text-[#526059] mt-0.5">
                    Orang Tua: {reg.fatherName} / {reg.motherName} · WA {reg.parentPhone} ·
                    Observasi: {formatDateId(reg.observationDate)} ({reg.observationSession})
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <select
                    aria-label={`Status seleksi ${reg.studentName}`}
                    value={reg.status}
                    onChange={(e) =>
                      onUpdateStatus(reg.id, e.target.value as PpdbStatus, reg.committeeNote)
                    }
                    className="px-3 py-2 text-xs font-medium bg-white border border-[#CBD3C8] rounded-md focus:outline-none focus:border-[#0F5238]"
                  >
                    {ALL_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>

                  {reg.migratedStudentId ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F5238] px-2">
                      <UserCheck className="w-4 h-4" />
                      Sudah Aktif di Data Siswa
                    </span>
                  ) : (
                    (reg.status === 'Diterima' || reg.status === 'Daftar Ulang') && (
                      <button
                        type="button"
                        onClick={() => onMigrateToStudent(reg)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#0F5238] rounded-md hover:bg-[#0B3F2B] whitespace-nowrap cursor-pointer"
                      >
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>Migrasi ke Siswa</span>
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-[#E1E6DF] flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                {editingNoteId === reg.id ? (
                  <div className="flex-1 flex flex-col sm:flex-row gap-2">
                    <input
                      value={noteDraft}
                      onChange={(e) => setNoteDraft(e.target.value)}
                      className="flex-1 px-3 py-1.5 text-xs border border-[#CBD3C8] rounded-md"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateStatus(reg.id, reg.status, noteDraft);
                        setEditingNoteId(null);
                      }}
                      className="px-3 py-1.5 text-xs font-medium text-white bg-[#0F5238] rounded-md cursor-pointer"
                    >
                      Simpan Catatan
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingNoteId(null)}
                      className="px-3 py-1.5 text-xs text-[#526059] border border-[#CBD3C8] rounded-md cursor-pointer"
                    >
                      Batal
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="text-xs text-[#526059] leading-relaxed">
                      <span className="font-medium text-[#14211B]">Catatan Panitia: </span>
                      {reg.committeeNote}
                      <span className="block mt-1 text-[#738079]">
                        Asal sekolah: {reg.previousSchool} · Hafalan awal: {reg.currentHafalan}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingNoteId(reg.id);
                        setNoteDraft(reg.committeeNote);
                      }}
                      className="text-xs font-medium text-[#0F5238] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Ubah catatan
                    </button>
                  </>
                )}
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
