import { useState } from 'react';
import { X } from 'lucide-react';
import { NEWS_ARTICLES } from '../data/content';
import type { NewsArticle } from '../types';
import { ResilientImage } from './ResilientImage';

interface NewsViewProps {
  initialArticleId?: string | null;
  onClearInitial?: () => void;
}

const CATEGORIES: ('Semua' | NewsArticle['category'])[] = [
  'Semua',
  'Agenda',
  'Program',
  'Prestasi',
];

export function NewsView({ initialArticleId, onClearInitial }: NewsViewProps) {
  const [filter, setFilter] = useState<'Semua' | NewsArticle['category']>('Semua');
  const [selected, setSelected] = useState<NewsArticle | null>(() => {
    if (!initialArticleId) return null;
    return NEWS_ARTICLES.find((a) => a.id === initialArticleId) || null;
  });

  const filtered =
    filter === 'Semua'
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.category === filter);

  const closeModal = () => {
    setSelected(null);
    onClearInitial?.();
  };

  return (
    <div className="bg-[#F8F9F7] min-h-[70vh]">
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 pt-12 pb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-[#0F5238] mb-2">Berita &amp; Agenda</p>
            <h1 className="font-display text-4xl font-semibold text-[#14211B]">
              Kabar kegiatan sekolah
            </h1>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-[#F1F4F0] border border-[#E1E6DF] rounded-lg self-start">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === cat
                    ? 'bg-white text-[#0F5238] shadow-sm'
                    : 'text-[#526059] hover:text-[#14211B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((article) => (
            <button
              key={article.id}
              type="button"
              onClick={() => setSelected(article)}
              className="text-left bg-white border border-[#E1E6DF] rounded-xl overflow-hidden group cursor-pointer flex flex-col"
            >
              <div className="aspect-[16/9] overflow-hidden bg-[#E9F2EE]">
                <ResilientImage
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs text-[#526059] mb-2">
                    <span>{article.category}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-[#14211B] group-hover:text-[#0F5238] transition-colors mb-2 leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-sm text-[#526059] leading-relaxed">{article.excerpt}</p>
                </div>
                <span className="mt-5 text-sm font-medium text-[#0F5238]">Baca selengkapnya</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#14211B]/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <article
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[#E1E6DF]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/9] relative bg-[#E9F2EE]">
              <ResilientImage
                src={selected.image}
                alt={selected.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={closeModal}
                aria-label="Tutup artikel"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 text-[#14211B] flex items-center justify-center hover:bg-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 md:p-8">
              <div className="text-xs text-[#526059] mb-2">
                {selected.category} · {selected.date} · {selected.readTime}
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-semibold text-[#14211B] mb-5 leading-tight">
                {selected.title}
              </h2>
              <div className="space-y-4 text-[15px] text-[#35443D] leading-relaxed">
                {selected.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 pt-5 border-t border-[#E1E6DF] flex justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-2.5 text-sm font-medium text-white bg-[#0F5238] rounded-md hover:bg-[#0B3F2B] cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
