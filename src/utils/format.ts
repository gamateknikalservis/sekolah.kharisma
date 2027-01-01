import type { Jenjang, PpdbRegistration } from '../types';

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateId(dateStr: string): string {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(d);
}

export function calcFinalScore(tugas: number, uts: number, uas: number): number {
  return Math.round(tugas * 0.3 + uts * 0.3 + uas * 0.4);
}

export function getPredicate(score: number): { letter: string; label: string } {
  if (score >= 90) return { letter: 'A', label: 'Sangat Baik' };
  if (score >= 80) return { letter: 'B', label: 'Baik' };
  if (score >= 70) return { letter: 'C', label: 'Cukup' };
  return { letter: 'D', label: 'Perlu Bimbingan' };
}

export function generateRegCode(existing: PpdbRegistration[]): string {
  const num = existing.length + 101;
  const suffix = String(num).padStart(4, '0');
  return `KHR-2027-${suffix}`;
}

export function generateNis(jenjang: Jenjang, count: number): string {
  const jenjangCode = jenjang === 'SD' ? '01' : jenjang === 'TK' ? '02' : '03';
  return `27${jenjangCode}${String(count + 1).padStart(3, '0')}`;
}

export function defaultClassByJenjang(jenjang: Jenjang): { className: string; teacher: string; targetJuz: number } {
  if (jenjang === 'PAUD') {
    return { className: 'PAUD Al-Fatihah', teacher: 'Ustadzah Nadia Rahma, S.Pd.', targetJuz: 0.5 };
  }
  if (jenjang === 'TK') {
    return { className: 'TK A Ar-Rahim', teacher: 'Ustadzah Siti Maryam, S.Pd.', targetJuz: 1 };
  }
  return { className: '1A Al-Kindi', teacher: 'Ustadzah Dewi Lestari, S.Pd.', targetJuz: 5 };
}

export function getMonthlySpp(jenjang: Jenjang): number {
  if (jenjang === 'PAUD') return 550000;
  if (jenjang === 'TK') return 650000;
  return 950000;
}
