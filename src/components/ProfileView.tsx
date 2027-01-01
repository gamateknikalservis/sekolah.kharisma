import { ArrowRight, FileText } from 'lucide-react';
import { FACILITIES, FOUNDATION_INFO, SCHOOL_IMAGES, SCHOOL_INFO } from '../data/content';
import type { MainView } from '../types';
import { InstagramIcon } from './InstagramIcon';
import { ResilientImage } from './ResilientImage';

interface ProfileViewProps {
  onNavigate: (view: MainView) => void;
  onOpenPpdb: () => void;
}

const MISSIONS = [
  'Menyelenggarakan pembinaan tahsin dan tahfizh Al-Qur’an metode talaqqi yang sistematis, menyenangkan, dan terpantau harian melalui SIAKAD.',
  'Mengintegrasikan Kurikulum Merdeka dengan standar kompetensi global untuk melatih bernalar kritis, literasi sains, serta kecakapan teknologi.',
  'Membangun budaya komunikasi dwibahasa (Indonesia–Inggris) secara bertahap agar siswa percaya diri berkarya di tingkat nasional maupun internasional.',
  'Menumbuhkan karakter kepemimpinan, amanah, dan kemandirian finansial melalui pembelajaran berbasis proyek serta kewirausahaan.',
];

const LEADERSHIP = [
  { name: 'Dr. H. Ahmad Fauzan, M.Pd.', role: 'Direktur Pendidikan & Yayasan', focus: 'Strategi Kurikulum & Mutu Akademik' },
  { name: 'Ustadz Luqman Hakim, Lc.', role: 'Koordinator Tahfizh & Diniyah', focus: 'Sanad Talaqqi & Evaluasi Hafalan' },
  { name: 'Ustadzah Nadia Rahma, S.Pd.', role: 'Kepala PAUD Islam Tahfizh', focus: 'Stimulasi Dini, Adab & Pengenalan Al-Qur’an' },
  { name: 'Ustadz Farhan Hidayat, S.Pd.', role: 'Kepala SD Islam Tahfizh', focus: 'Literasi, Numerasi & Bilingual' },
  { name: 'Ustadzah Siti Maryam, S.Pd.', role: 'Kepala TK Islam Tahfizh', focus: 'Pembelajaran Sentra & Ramah Anak' },
  { name: 'Ms. Sarah Amalia, S.Pd.', role: 'Koordinator Program Bilingual', focus: 'Cambridge Alignment & Public Speaking' },
];

export function ProfileView({ onNavigate, onOpenPpdb }: ProfileViewProps) {
  return (
    <div className="bg-[#F8F9F7]">
      {/* Header */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 pt-12 pb-12">
        <p className="text-sm font-medium text-[#0F5238] mb-3">Profil Sekolah</p>
        <h1
          className="font-display text-4xl md:text-5xl font-semibold text-[#14211B] max-w-3xl leading-[1.12] mb-5"
          style={{ textWrap: 'balance' }}
        >
          Mengenal {SCHOOL_INFO.fullName}
        </h1>
        <p className="text-base md:text-[17px] text-[#526059] max-w-2xl leading-relaxed">
          Didirikan di Kabupaten Kudus dengan semangat melahirkan generasi beriman kokoh, mencintai
          Al-Qur’an, cakap berbahasa asing, dan siap memimpin perubahan dengan karya nyata.
        </p>

        <div className="mt-10 rounded-xl overflow-hidden aspect-[21/9] bg-[#E9F2EE]">
          <ResilientImage
            src={SCHOOL_IMAGES.heroCampus}
            alt="Kawasan kampus Kharisma Kudus"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Naungan Yayasan As'ariyah */}
      <section className="bg-white border-y border-[#E1E6DF]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-20 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 flex flex-col items-start">
              <div className="w-32 h-32 md:w-36 md:h-36 p-2 bg-white border border-[#E1E6DF] rounded-xl mb-5 flex items-center justify-center">
                <img
                  src={FOUNDATION_INFO.logo}
                  alt="Logo resmi Yayasan As'ariyah"
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="text-sm font-medium text-[#0F5238] mb-1">Lembaga Penaung</p>
              <h2 className="font-display text-3xl font-semibold text-[#14211B] leading-tight mb-3">
                {FOUNDATION_INFO.name}
              </h2>
              <p className="text-sm text-[#526059] leading-relaxed mb-5">
                Menaungi seluruh lembaga pendidikan PAUD, TK, dan SDIT Kharisma serta Pondok
                Pesantren Tahfidz As’ariyah.
              </p>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 w-full">
                <a
                  href={FOUNDATION_INFO.profilePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-2.5 text-sm font-medium text-[#0F5238] border border-[#0F5238] rounded-md hover:bg-[#E9F2EE] transition-colors"
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  <span>Lihat Profil Yayasan (PDF)</span>
                </a>
                <a
                  href={FOUNDATION_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-2.5 text-sm font-medium text-[#14211B] border border-[#CBD3C8] rounded-md hover:border-[#0F5238] hover:text-[#0F5238] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 shrink-0 text-[#0F5238]" />
                  <span>Dokumentasi &amp; Foto ({FOUNDATION_INFO.instagramHandle})</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-8">
              <div>
                <p className="text-sm font-medium text-[#0F5238] mb-2">Visi Yayasan As’ariyah</p>
                <blockquote className="font-display text-2xl font-semibold text-[#14211B] leading-snug">
                  “{FOUNDATION_INFO.vision}”
                </blockquote>
              </div>

              <div>
                <p className="text-sm font-medium text-[#0F5238] mb-3">Misi &amp; Arah Pendidikan</p>
                <div className="divide-y divide-[#E1E6DF] border-t border-[#E1E6DF]">
                  {MISSIONS.map((mission, idx) => (
                    <div key={mission} className="py-4 flex items-start gap-5">
                      <span className="font-mono text-sm text-[#0F5238] shrink-0 mt-0.5 tabular-nums">
                        0{idx + 1}
                      </span>
                      <p className="text-[15px] text-[#14211B] leading-relaxed">{mission}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-[#E1E6DF]">
                <div>
                  <h3 className="text-sm font-semibold text-[#14211B] mb-3">
                    Lembaga yang Dinaungi
                  </h3>
                  <ul className="space-y-2.5 text-sm">
                    {FOUNDATION_INFO.institutions.map((inst) => (
                      <li key={inst.name}>
                        <div className="font-medium text-[#14211B]">
                          {inst.name}{' '}
                          <span className="text-xs font-normal text-[#0F5238]">· {inst.label}</span>
                        </div>
                        <div className="text-xs text-[#526059]">{inst.location}</div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#14211B] mb-3">
                    Legalitas &amp; Riwayat Akta Notaris
                  </h3>
                  <ul className="space-y-2.5 text-sm">
                    {FOUNDATION_INFO.deeds.map((deed) => (
                      <li key={deed.year}>
                        <div className="font-medium text-[#14211B] tabular-nums">{deed.title}</div>
                        <div className="text-xs text-[#526059]">{deed.notary}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-[#E1E6DF] flex flex-wrap gap-x-8 gap-y-2 text-xs text-[#526059] tabular-nums">
            <span>NPSN: {SCHOOL_INFO.npsn}</span>
            <span>Status: Swasta Terakreditasi A</span>
            <span>Alamat: {SCHOOL_INFO.address}</span>
          </div>
        </div>
      </section>

      {/* Sambutan Pimpinan */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <div className="aspect-[3/4] rounded-xl overflow-hidden bg-[#E9F2EE]">
              <ResilientImage
                src={SCHOOL_IMAGES.headmaster}
                alt={SCHOOL_INFO.headmaster.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
          <div className="lg:col-span-8 space-y-5">
            <p className="text-sm font-medium text-[#0F5238]">Sambutan Direktur Pendidikan</p>
            <h2 className="font-display text-3xl font-semibold text-[#14211B]">
              Mendidik akal, hati, dan kemandirian secara utuh
            </h2>
            <p className="text-[15px] text-[#526059] leading-relaxed">
              Assalamu’alaikum warahmatullahi wabarakatuh. Di era perubahan teknologi yang sangat
              cepat, tantangan orang tua bukan hanya memastikan anak memperoleh nilai akademik
              yang baik, melainkan menanamkan kompas akhlak dan ketangguhan karakter yang kokoh.
            </p>
            <p className="text-[15px] text-[#526059] leading-relaxed">
              Di {SCHOOL_INFO.fullName}, kami membangun ekosistem belajar yang terhubung erat
              antara guru, musyrif tahfizh, siswa, dan orang tua. Melalui dukungan Sistem Informasi
              Akademik (SIAKAD), setiap capaian hafalan Al-Qur’an, presensi, nilai mata pelajaran,
              hingga administrasi sekolah dapat diakses secara rapi dan transparan.
            </p>
            <div className="pt-4 border-t border-[#E1E6DF]">
              <p className="font-semibold text-[#14211B]">{SCHOOL_INFO.headmaster.name}</p>
              <p className="text-sm text-[#526059]">{SCHOOL_INFO.headmaster.bio}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pimpinan & Pengajar Inti */}
      <section className="bg-white border-y border-[#E1E6DF]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-20">
          <div className="mb-10">
            <p className="text-sm font-medium text-[#0F5238] mb-2">Struktur Kepemimpinan</p>
            <h2 className="font-display text-3xl font-semibold text-[#14211B]">
              Dewan pimpinan &amp; koordinator akademik
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {LEADERSHIP.map((person) => (
              <div key={person.name} className="py-5 border-b border-[#E1E6DF]">
                <h3 className="text-base font-semibold text-[#14211B]">{person.name}</h3>
                <p className="text-sm text-[#0F5238] mt-1">{person.role}</p>
                <p className="text-xs text-[#526059] mt-1">{person.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fasilitas Kampus */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-[#0F5238] mb-2">Fasilitas Belajar</p>
            <h2 className="font-display text-3xl font-semibold text-[#14211B]">
              Sarana penunjang akademik dan ibadah
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenPpdb}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0F5238] rounded-md hover:bg-[#0B3F2B] transition-colors cursor-pointer"
            >
              <span>Daftar PPDB</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('program')}
              className="px-4 py-2.5 text-sm font-medium text-[#14211B] border border-[#CBD3C8] bg-white rounded-md hover:border-[#0F5238] cursor-pointer"
            >
              Lihat Program
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACILITIES.map((fac, idx) => (
            <div key={fac.name} className="bg-white border border-[#E1E6DF] rounded-xl p-6">
              <div className="text-xs font-mono text-[#738079] mb-2">0{idx + 1}</div>
              <h3 className="font-display text-xl font-semibold text-[#14211B] mb-2">
                {fac.name}
              </h3>
              <p className="text-sm text-[#526059] leading-relaxed">{fac.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
