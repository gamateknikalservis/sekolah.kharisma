import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { MainView } from '../types';

interface NavbarProps {
  activeView: MainView;
  onNavigate: (view: MainView) => void;
  onStartPpdb: () => void;
}

const NAV_ITEMS: { id: MainView; label: string }[] = [
  { id: 'profil', label: 'Profil' },
  { id: 'program', label: 'Program' },
  { id: 'ppdb', label: 'PPDB' },
  { id: 'berita', label: 'Berita' },
  { id: 'siakad', label: 'SIAKAD' },
];

export function Navbar({ activeView, onNavigate, onStartPpdb }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (view: MainView) => {
    onNavigate(view);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="no-print sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E1E6DF]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-2xl font-semibold tracking-tight text-[#14211B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5238] rounded-sm"
        >
          Kharisma
        </button>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#526059]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5238] rounded-sm ${
                  isActive
                    ? 'text-[#0F5238] font-semibold'
                    : 'text-[#526059] hover:text-[#14211B]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#0F5238] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => {
              onStartPpdb();
              setMobileOpen(false);
            }}
            className="px-5 py-2.5 text-sm font-medium text-white bg-[#0F5238] rounded-md hover:bg-[#0B3F2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5238] focus-visible:ring-offset-2"
          >
            Daftar PPDB
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
          className="md:hidden p-2 text-[#14211B] rounded-md hover:bg-[#F1F4F0] transition-colors shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#E1E6DF] px-5 py-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`w-full text-left px-3 py-3 text-sm font-medium rounded-md transition-colors ${
                activeView === item.id
                  ? 'bg-[#E9F2EE] text-[#0F5238] font-semibold'
                  : 'text-[#14211B] hover:bg-[#F1F4F0]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 border-t border-[#E1E6DF]">
            <button
              type="button"
              onClick={() => {
                onStartPpdb();
                setMobileOpen(false);
              }}
              className="w-full py-3 text-sm font-medium text-white bg-[#0F5238] rounded-md hover:bg-[#0B3F2B] transition-colors"
            >
              Daftar PPDB
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
