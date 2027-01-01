import { ArrowRight } from 'lucide-react';
import { CORE_PILLARS, JENJANG_PROGRAMS, SCHOOL_IMAGES } from '../data/content';
import type { Jenjang } from '../types';
import { formatRupiah } from '../utils/format';
import { ResilientImage } from './ResilientImage';

interface ProgramsViewProps {
  onOpenPpdb: (jenjang: Jenjang) => void;
}

export function ProgramsView({ onOpenPpdb }: ProgramsViewProps) {
  return (
    <div className="bg-[#F8F9F7]">
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 pt-12 pb-12">
        <p className="text-sm font-medium text-[#0F5238] mb-3">Program &amp; Jenjang</p>
        <h1
          className="font-display text-4xl md:text-5xl font-semibold text-[#14211B] max-w-3xl leading-[1.12] mb-5"
          style={{ textWrap: 'balance' }}
        >
          Kurikulum terintegrasi untuk setiap tahap tumbuh kembang
        </h1>
        <p className="text-base md:text-[17px] text-[#526059] max-w-2xl leading-relaxed">
          Dirancang agar hafalan Al-Qur’an, kompetensi sains dan literasi global, kemampuan bahasa
          Inggris, serta kepemimpinan wirausaha saling menguatkan sejak usia dini.
        </p>
      </section>

      {/* Detailed Jenjang Sections */}
      <section className="bg-white border-y border-[#E1E6DF]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 divide-y divide-[#E1E6DF]">
          {JENJANG_PROGRAMS.map((prog, index) => (
            <div
              key={prog.code}
              className="py-14 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
            >
              <div
                className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-2' : ''}`}
              >
                <div className="h-full min-h-[280px] rounded-xl overflow-hidden bg-[#F6FAF5] flex items-center justify-center">
                  <ResilientImage
                    src={prog.image}
                    alt={prog.name}
                    className={`w-full h-full ${
                      prog.image === SCHOOL_IMAGES.scienceGlobal
                        ? 'object-contain max-h-[480px]'
                        : 'object-cover'
                    }`}
                  />
                </div>
              </div>
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="text-xs font-mono text-[#0F5238] mb-2">
                  Jenjang 0{index + 1} · {prog.ageRange} · {prog.schoolHours}
                </p>
                <h2 className="font-display text-3xl font-semibold text-[#14211B] mb-2">
                  {prog.name}
                </h2>
                <p className="text-sm font-medium text-[#526059] mb-4">{prog.curriculum}</p>
                <p className="text-[15px] text-[#526059] leading-relaxed mb-6">
                  {prog.description}
                </p>
                <ul className="space-y-2 text-sm text-[#14211B] mb-7">
                  {prog.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="text-[#0F5238]">—</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div>
                  <button
                    type="button"
                    onClick={() => onOpenPpdb(prog.code)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0F5238] rounded-md hover:bg-[#0B3F2B] transition-colors cursor-pointer"
                  >
                    <span>Daftar {prog.code}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-20">
        <div className="mb-8">
          <p className="text-sm font-medium text-[#0F5238] mb-2">Ringkasan Biaya &amp; Target</p>
          <h2 className="font-display text-3xl font-semibold text-[#14211B]">
            Perbandingan jenjang tahun ajaran 2027/2028
          </h2>
        </div>
        <div className="bg-white border border-[#E1E6DF] rounded-xl overflow-x-auto">
          <table className="w-full text-sm text-left min-w-[680px]">
            <thead>
              <tr className="border-b border-[#E1E6DF] text-xs font-medium text-[#526059] bg-[#F8F9F7]">
                <th className="py-3.5 px-5">Komponen</th>
                {JENJANG_PROGRAMS.map((p) => (
                  <th key={p.code} className="py-3.5 px-5 text-[#14211B] font-semibold">
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E1E6DF] tabular-nums">
              <tr>
                <td className="py-3.5 px-5 text-[#526059]">Usia Ideal</td>
                {JENJANG_PROGRAMS.map((p) => (
                  <td key={p.code} className="py-3.5 px-5 text-[#14211B]">{p.ageRange}</td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 text-[#526059]">Target Hafalan</td>
                {JENJANG_PROGRAMS.map((p) => (
                  <td key={p.code} className="py-3.5 px-5 font-medium text-[#0F5238]">{p.targetHafalan}</td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 text-[#526059]">Rasio Guru : Siswa</td>
                {JENJANG_PROGRAMS.map((p) => (
                  <td key={p.code} className="py-3.5 px-5 text-[#14211B]">{p.ratio}</td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 text-[#526059]">Biaya Formulir &amp; Observasi</td>
                {JENJANG_PROGRAMS.map((p) => (
                  <td key={p.code} className="py-3.5 px-5 text-[#14211B]">{formatRupiah(p.fees.registration)}</td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 text-[#526059]">Infaq Pengembangan (Sekali)</td>
                {JENJANG_PROGRAMS.map((p) => (
                  <td key={p.code} className="py-3.5 px-5 text-[#14211B]">{formatRupiah(p.fees.development)}</td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 text-[#526059]">Seragam &amp; Buku Tahun Pertama</td>
                {JENJANG_PROGRAMS.map((p) => (
                  <td key={p.code} className="py-3.5 px-5 text-[#14211B]">{formatRupiah(p.fees.uniformBooks)}</td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 text-[#526059]">SPP Bulanan</td>
                {JENJANG_PROGRAMS.map((p) => (
                  <td key={p.code} className="py-3.5 px-5 font-semibold text-[#14211B]">
                    {formatRupiah(p.fees.monthlySpp)}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Four Pillars Summary */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {CORE_PILLARS.map((pillar) => (
            <div key={pillar.number} className="bg-white border border-[#E1E6DF] rounded-xl p-6">
              <div className="text-xs font-mono text-[#0F5238] mb-2">
                {pillar.number}. {pillar.subtitle}
              </div>
              <h3 className="font-display text-xl font-semibold text-[#14211B] mb-2">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#526059] leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
