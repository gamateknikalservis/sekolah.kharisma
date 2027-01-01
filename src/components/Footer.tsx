import { FOUNDATION_INFO, SCHOOL_INFO } from '../data/content';
import type { MainView } from '../types';
import { InstagramIcon } from './InstagramIcon';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onNavigate: (view: MainView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (view: MainView) => {
    onNavigate(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print bg-[#14211B] text-[#E6ECE8] border-t border-[#1F3128]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-lg bg-white p-1 shrink-0 flex items-center justify-center">
                <img
                  src={FOUNDATION_INFO.logo}
                  alt="Logo Yayasan As'ariyah"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="font-display text-2xl font-semibold text-white tracking-tight leading-none">
                  {SCHOOL_INFO.name}
                </div>
                <div className="text-xs text-[#9BC4AE] mt-1">
                  Di bawah naungan {FOUNDATION_INFO.name}
                </div>
              </div>
            </div>
            <p className="text-sm text-[#B7C4BC] leading-relaxed max-w-md">
              {SCHOOL_INFO.fullName} menyelenggarakan pendidikan terpadu jenjang PAUD, TK,
              dan SD Islam Tahfizh (SDIT) dengan Sistem Informasi Akademik terintegrasi.
            </p>
            <p className="text-xs text-[#91A298]">
              NPSN {SCHOOL_INFO.npsn} · {SCHOOL_INFO.tagline}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-semibold text-white">Navigasi</h4>
            <ul className="space-y-2.5 text-sm text-[#B7C4BC]">
              <li>
                <button type="button" onClick={() => go('profil')} className="hover:text-white transition-colors cursor-pointer">
                  Profil Sekolah
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('program')} className="hover:text-white transition-colors cursor-pointer">
                  Program &amp; Jenjang
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('ppdb')} className="hover:text-white transition-colors cursor-pointer">
                  PPDB Online {SCHOOL_INFO.academicYear}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('berita')} className="hover:text-white transition-colors cursor-pointer">
                  Berita &amp; Agenda
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('siakad')} className="hover:text-white transition-colors cursor-pointer">
                  Portal SIAKAD
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="text-sm font-semibold text-white">Kampus &amp; Sekretariat PPDB</h4>
            <p className="text-sm text-[#B7C4BC] leading-relaxed">{SCHOOL_INFO.address}</p>
            <div className="space-y-1.5 text-sm text-[#B7C4BC] tabular-nums">
              <p>
                <a
                  href={`${SCHOOL_INFO.whatsappLink}?text=${encodeURIComponent('Assalamu’alaikum, saya ingin bertanya mengenai Kharisma Qur’anic Global School.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white hover:text-[#7CE09B] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>WhatsApp: {SCHOOL_INFO.phone}</span>
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${SCHOOL_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  Email: {SCHOOL_INFO.email}
                </a>
              </p>
              <p>
                <a
                  href={FOUNDATION_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white hover:text-[#9BC4AE] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 shrink-0 text-[#9BC4AE]" />
                  <span>Instagram: {FOUNDATION_INFO.instagramHandle}</span>
                </a>
              </p>
              <p>Jam Layanan: Senin–Sabtu, 07.30–15.30 WIB</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#24382E] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#91A298]">
          <p>© 2027 {FOUNDATION_INFO.name} · {SCHOOL_INFO.fullName}. Seluruh hak dilindungi.</p>
          <p>Kabupaten Kudus, Jawa Tengah</p>
        </div>
      </div>
    </footer>
  );
}
