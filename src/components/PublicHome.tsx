import { useState } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import {
  CORE_PILLARS,
  FOUNDATION_INFO,
  JENJANG_PROGRAMS,
  NEWS_ARTICLES,
  SCHOOL_IMAGES,
  SCHOOL_INFO,
  TESTIMONIALS,
} from '../data/content';
import type { Jenjang, MainView } from '../types';
import { formatRupiah } from '../utils/format';
import { InstagramIcon } from './InstagramIcon';
import { ResilientImage } from './ResilientImage';

interface PublicHomeProps {
  studentCount: number;
  ppdbCount: number;
  onNavigate: (view: MainView) => void;
  onOpenPpdb: (jenjang?: Jenjang) => void;
  onOpenNews: (articleId: string) => void;
}

export function PublicHome({
  studentCount,
  ppdbCount,
  onNavigate,
  onOpenPpdb,
  onOpenNews,
}: PublicHomeProps) {
  const [selectedJenjang, setSelectedJenjang] = useState<Jenjang>('SD');
  const activeProgram =
    JENJANG_PROGRAMS.find((p) => p.code === selectedJenjang) || JENJANG_PROGRAMS[1];

  return (
    <div className="bg-[#F8F9F7]">
      {/* Hero Split */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 pt-10 pb-12 md:pt-14 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            <p className="text-sm font-medium text-[#0F5238] mb-4">
              {SCHOOL_INFO.fullName} · Kudus, Jawa Tengah
            </p>
            <h1
              className="font-display font-semibold text-[#14211B] leading-[1.1] tracking-tight mb-6"
              style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.65rem)', textWrap: 'balance' }}
            >
              Membentuk generasi Qur’ani berwawasan global
            </h1>
            <p className="text-base md:text-[17px] text-[#526059] leading-[1.68] max-w-[54ch] mb-8">
              Pendidikan Islam terpadu jenjang PAUD, TK, dan SD Islam Tahfizh yang memadukan
              hafalan Al-Qur’an metode talaqqi, standar akademik global, komunikasi bilingual, serta
              jiwa kepemimpinan—didukung Sistem Informasi Akademik terintegrasi.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenPpdb()}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#0F5238] rounded-md hover:bg-[#0B3F2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5238] focus-visible:ring-offset-2"
              >
                <span>Daftar PPDB {SCHOOL_INFO.academicYear}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('siakad')}
                className="inline-flex items-center gap-1.5 px-5 py-3.5 text-sm font-medium text-[#14211B] border border-[#CBD3C8] bg-white rounded-md hover:border-[#0F5238] hover:text-[#0F5238] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Buka Portal SIAKAD</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[460px] rounded-xl overflow-hidden bg-[#E9F2EE]">
              <ResilientImage
                src={SCHOOL_IMAGES.heroCampus}
                alt="Gedung utama kampus Kharisma Qur'anic Global School di Kudus, Jawa Tengah"
                fallbackTitle="Kampus Kharisma Qur'anic Global School"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14211B]/80 via-[#14211B]/35 to-transparent p-6 md:p-7">
                <p className="text-xs font-medium text-[#E4ECE7]">
                  Open House &amp; Tur Kampus · Setiap Sabtu, 08.30 WIB
                </p>
                <p className="font-display text-lg md:text-xl text-white mt-1">
                  Lingkungan belajar hijau dan kondusif untuk bertumbuh
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column institutional proof strip */}
        <div className="mt-10 md:mt-12 bg-white border border-[#E1E6DF] rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E1E6DF]">
          <div className="p-6">
            <div className="font-display text-2xl md:text-3xl font-semibold text-[#14211B] tabular-nums">
              3 Jenjang
            </div>
            <p className="text-sm text-[#526059] mt-1">PAUD, TK, dan SD Islam Tahfizh</p>
          </div>
          <div className="p-6">
            <div className="font-display text-2xl md:text-3xl font-semibold text-[#14211B] tabular-nums">
              1–8 Juz
            </div>
            <p className="text-sm text-[#526059] mt-1">Target hafalan terstruktur</p>
          </div>
          <div className="p-6">
            <div className="font-display text-2xl md:text-3xl font-semibold text-[#14211B] tabular-nums">
              Akreditasi A
            </div>
            <p className="text-sm text-[#526059] mt-1">Kurikulum Merdeka &amp; Global</p>
          </div>
          <div className="p-6">
            <div className="font-display text-2xl md:text-3xl font-semibold text-[#0F5238] tabular-nums">
              {studentCount + 119} Siswa
            </div>
            <p className="text-sm text-[#526059] mt-1">
              {ppdbCount} pendaftar baru di antrean PPDB
            </p>
          </div>
        </div>

        {/* Naungan Yayasan As'ariyah */}
        <div className="mt-6 bg-white border border-[#E1E6DF] rounded-xl p-6 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <img
              src={FOUNDATION_INFO.logo}
              alt="Logo Yayasan As'ariyah"
              className="w-16 h-16 md:w-20 md:h-20 object-contain shrink-0 rounded-lg bg-white"
            />
            <div>
              <p className="text-xs font-medium text-[#0F5238]">
                Di Bawah Naungan {FOUNDATION_INFO.name}
              </p>
              <h2 className="font-display text-xl md:text-2xl font-semibold text-[#14211B] mt-0.5">
                Menaungi seluruh lembaga PAUD, TK, dan SDIT Kharisma
              </h2>
              <p className="text-xs md:text-sm text-[#526059] mt-1 leading-relaxed">
                Akta Notaris sejak 1984 · {FOUNDATION_INFO.vision}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('profil')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F5238] hover:text-[#0B3F2B] whitespace-nowrap shrink-0 self-start md:self-center cursor-pointer"
          >
            <span>Profil yayasan</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Empat Pilar Pendidikan (Asymmetric Bento Grid) */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-20 border-t border-[#E1E6DF]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0F5238] mb-2">Empat Pilar Pendidikan</p>
            <h2
              className="font-display text-3xl md:text-[36px] font-semibold text-[#14211B] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Menyeimbangkan kedalaman iman dan kesiapan abad ke-21
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('program')}
            className="inline-flex items-center gap-1 text-sm font-medium text-[#0F5238] hover:text-[#0B3F2B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Lihat kurikulum lengkap</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Pillar 01: Featured Wide */}
          <article className="lg:col-span-7 bg-white border border-[#E1E6DF] rounded-xl overflow-hidden flex flex-col">
            <div className="aspect-[16/9] overflow-hidden bg-[#E9F2EE]">
              <ResilientImage
                src={CORE_PILLARS[0].image}
                alt="Halaqah Tahfizh Al-Qur'an siswa Kharisma"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono text-[#0F5238] mb-2">
                  {CORE_PILLARS[0].number}. {CORE_PILLARS[0].subtitle}
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#14211B] mb-3">
                  {CORE_PILLARS[0].title}
                </h3>
                <p className="text-[15px] text-[#526059] leading-relaxed">
                  {CORE_PILLARS[0].description}
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#E1E6DF] flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#526059]">
                {CORE_PILLARS[0].outcomes.map((outcome) => (
                  <span key={outcome}>{outcome}</span>
                ))}
              </div>
            </div>
          </article>

          {/* Pillar 02 & 03 stacked */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <article className="bg-white border border-[#E1E6DF] rounded-xl overflow-hidden flex-1 flex flex-col">
              <div className="aspect-[4/3] overflow-hidden bg-[#F6FAF5]">
                <ResilientImage
                  src={CORE_PILLARS[1].image}
                  alt="Dokumentasi kegiatan Hari Santri SDIT Kharisma Kudus"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="p-6 flex-1">
                <div className="text-xs font-mono text-[#0F5238] mb-2">
                  {CORE_PILLARS[1].number}. {CORE_PILLARS[1].subtitle}
                </div>
                <h3 className="font-display text-xl font-semibold text-[#14211B] mb-2">
                  {CORE_PILLARS[1].title}
                </h3>
                <p className="text-sm text-[#526059] leading-relaxed">
                  {CORE_PILLARS[1].description}
                </p>
              </div>
            </article>

            <article className="bg-[#14211B] text-white rounded-xl p-6 md:p-7">
              <div className="text-xs font-mono text-[#9BC4AE] mb-2">
                {CORE_PILLARS[2].number}. {CORE_PILLARS[2].subtitle}
              </div>
              <h3 className="font-display text-xl font-semibold text-white mb-2">
                {CORE_PILLARS[2].title}
              </h3>
              <p className="text-sm text-[#C8D4CC] leading-relaxed mb-4">
                {CORE_PILLARS[2].description}
              </p>
              <div className="text-xs text-[#9BC4AE] space-y-1">
                {CORE_PILLARS[2].outcomes.map((o) => (
                  <p key={o}>— {o}</p>
                ))}
              </div>
            </article>
          </div>

          {/* Pillar 04: Full Width Horizontal Split */}
          <article className="lg:col-span-12 bg-white border border-[#E1E6DF] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-6 md:p-9 flex flex-col justify-center">
              <div className="text-xs font-mono text-[#9A6B16] mb-2">
                {CORE_PILLARS[3].number}. {CORE_PILLARS[3].subtitle}
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#14211B] mb-3">
                {CORE_PILLARS[3].title}
              </h3>
              <p className="text-[15px] text-[#526059] leading-relaxed max-w-2xl mb-6">
                {CORE_PILLARS[3].description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-[#E1E6DF] text-sm text-[#14211B]">
                {CORE_PILLARS[3].outcomes.map((item) => (
                  <div key={item} className="font-medium leading-snug">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 min-h-[240px] bg-[#E9F2EE]">
              <ResilientImage
                src={CORE_PILLARS[3].image}
                alt="Kebersamaan guru dan siswa Kharisma Kudus dalam kegiatan sekolah"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </article>
        </div>
      </section>

      {/* Interactive Jenjang Explorer */}
      <section className="bg-white border-y border-[#E1E6DF]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-medium text-[#0F5238] mb-2">Jenjang Pendidikan</p>
              <h2 className="font-display text-3xl md:text-[36px] font-semibold text-[#14211B]">
                Jalur belajar berkelanjutan dari PAUD hingga SD Islam Tahfizh
              </h2>
            </div>

            {/* Interactive Segmented Control */}
            <div
              role="tablist"
              aria-label="Pilih jenjang pendidikan"
              className="inline-flex items-center gap-1 p-1 bg-[#F1F4F0] rounded-lg border border-[#E1E6DF] self-start md:self-auto"
            >
              {JENJANG_PROGRAMS.map((prog) => {
                const active = prog.code === selectedJenjang;
                return (
                  <button
                    key={prog.code}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedJenjang(prog.code)}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#0F5238] shadow-sm'
                        : 'text-[#526059] hover:text-[#14211B]'
                    }`}
                  >
                    {prog.code === 'PAUD'
                      ? 'PAUD Islam Tahfizh'
                      : prog.code === 'TK'
                        ? 'TK Islam Tahfizh'
                        : 'SD Islam Tahfizh'}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[300px] rounded-xl overflow-hidden bg-[#F6FAF5] flex items-center justify-center">
                <ResilientImage
                  src={activeProgram.image}
                  alt={activeProgram.name}
                  className={`w-full h-full ${
                    activeProgram.image === SCHOOL_IMAGES.scienceGlobal
                      ? 'object-contain max-h-[480px]'
                      : 'object-cover'
                  }`}
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#526059] mb-2">
                  {activeProgram.ageRange} · {activeProgram.schoolHours} · Rasio{' '}
                  {activeProgram.ratio}
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#14211B] mb-2">
                  {activeProgram.name}
                </h3>
                <p className="text-sm font-medium text-[#0F5238] mb-4">
                  {activeProgram.tagline}
                </p>
                <p className="text-[15px] text-[#526059] leading-relaxed mb-6">
                  {activeProgram.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 py-5 border-y border-[#E1E6DF] mb-6">
                  <div>
                    <span className="text-xs text-[#738079]">Target Hafalan Lulus</span>
                    <div className="text-base font-semibold text-[#14211B] mt-0.5 tabular-nums">
                      {activeProgram.targetHafalan}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-[#738079]">SPP Bulanan</span>
                    <div className="text-base font-semibold text-[#14211B] mt-0.5 tabular-nums">
                      {formatRupiah(activeProgram.fees.monthlySpp)} / bulan
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-xs text-[#738079]">Kurikulum Utama</span>
                    <div className="text-sm font-medium text-[#14211B] mt-0.5">
                      {activeProgram.curriculum}
                    </div>
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-[#526059] mb-8">
                  {activeProgram.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="text-[#0F5238] font-semibold mt-0.5">—</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenPpdb(activeProgram.code)}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#0F5238] rounded-md hover:bg-[#0B3F2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Daftar {activeProgram.code} Online</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('ppdb')}
                  className="text-sm font-medium text-[#14211B] underline underline-offset-4 hover:text-[#0F5238] transition-colors cursor-pointer"
                >
                  Rincian biaya &amp; alur seleksi
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Headmaster Message & Testimonials */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16">
          <div className="lg:col-span-4">
            <div className="aspect-[3/4] max-w-[340px] mx-auto lg:mx-0 rounded-xl overflow-hidden bg-[#E9F2EE]">
              <ResilientImage
                src={SCHOOL_IMAGES.headmaster}
                alt={SCHOOL_INFO.headmaster.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-[#0F5238] mb-3">Sambutan Pimpinan</p>
            <blockquote className="font-display text-2xl md:text-[30px] text-[#14211B] leading-[1.35] mb-6">
              “{SCHOOL_INFO.headmaster.quote}”
            </blockquote>
            <div className="text-sm">
              <p className="font-semibold text-[#14211B]">{SCHOOL_INFO.headmaster.name}</p>
              <p className="text-[#526059]">
                {SCHOOL_INFO.headmaster.role} · {SCHOOL_INFO.fullName}
              </p>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onNavigate('profil')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F5238] hover:text-[#0B3F2B] cursor-pointer"
              >
                <span>Baca profil lengkap, visi &amp; fasilitas</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Testimonials adjacent to institutional claims */}
        <div className="pt-12 border-t border-[#E1E6DF] grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <figure key={item.name} className="flex flex-col justify-between">
              <blockquote className="text-[15px] text-[#35443D] leading-relaxed mb-5">
                “{item.quote}”
              </blockquote>
              <figcaption className="text-sm">
                <div className="font-semibold text-[#14211B]">{item.name}</div>
                <div className="text-xs text-[#526059] mt-0.5">
                  {item.role} · {item.context}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Berita & Agenda Terbaru */}
      <section className="bg-white border-t border-[#E1E6DF]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-20">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-medium text-[#0F5238] mb-2">Kabar Kampus</p>
              <h2 className="font-display text-3xl font-semibold text-[#14211B]">
                Berita &amp; agenda terbaru
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={FOUNDATION_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14211B] hover:text-[#0F5238] whitespace-nowrap shrink-0"
              >
                <InstagramIcon className="w-4 h-4 text-[#0F5238]" />
                <span>Dokumentasi {FOUNDATION_INFO.instagramHandle}</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('berita')}
                className="inline-flex items-center gap-1 text-sm font-medium text-[#0F5238] hover:text-[#0B3F2B] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Semua berita</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {NEWS_ARTICLES.slice(0, 3).map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => onOpenNews(article.id)}
                className="text-left group cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#E9F2EE] mb-4">
                  <ResilientImage
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="text-xs text-[#526059] mb-2">
                  <span>{article.category}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{article.date}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#14211B] group-hover:text-[#0F5238] transition-colors leading-snug mb-2">
                  {article.title}
                </h3>
                <p className="text-sm text-[#526059] leading-relaxed line-clamp-2">
                  {article.excerpt}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Final Conversion Band */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-20">
        <div className="bg-[#0F5238] text-white rounded-2xl p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2
              className="font-display text-2xl md:text-[34px] font-semibold leading-tight mb-3"
              style={{ textWrap: 'balance' }}
            >
              Satu ekosistem terpadu dari pendaftaran hingga laporan belajar
            </h2>
            <p className="text-sm md:text-base text-[#D3E3DC] leading-relaxed">
              Calon siswa yang mendaftar lewat formulir PPDB online langsung terhubung ke panel
              verifikasi panitia, penjadwalan observasi, dan migrasi data siswa di Portal SIAKAD
              Kharisma.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenPpdb()}
              className="px-6 py-3 text-sm font-medium bg-white text-[#0F5238] rounded-md hover:bg-[#F1F4F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Mulai Pendaftaran Online
            </button>
            <button
              type="button"
              onClick={() => onNavigate('siakad')}
              className="px-6 py-3 text-sm font-medium border border-white/35 text-white rounded-md hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Masuk SIAKAD
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
