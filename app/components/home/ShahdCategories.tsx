import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { HONEY_ICONS } from './icons-shahd';

export interface ShahdCategoriesData {
  title?: string;
  subtitle?: string;
  [key: string]: unknown;
}

const CATS = [
  { k: 'jar', ar: 'عسل سدر', en: 'Sidr honey' },
  { k: 'flower', ar: 'عسل زهور', en: 'Wildflower' },
  { k: 'leaf', ar: 'عسل سمر', en: 'Samar honey' },
  { k: 'comb', ar: 'أقراص العسل', en: 'Honeycomb' },
  { k: 'bee', ar: 'غذاء ملكات النحل', en: 'Royal jelly' },
  { k: 'spoon', ar: 'حبوب اللقاح', en: 'Bee pollen' },
];

export const ShahdCategories = memo(function ShahdCategories({ data }: { data: ShahdCategoriesData }) {
  return (
    <section className="shahd-categories">
      <div className="container">
        <header className="shahd-categories__head">
          <p className="shahd-kicker">{data.subtitle || 'أنواع العسل'}</p>
          <h2>{data.title || 'اختر عسلك من المنحل'}</h2>
        </header>
        <div className="shahd-categories__grid">
          {CATS.map((c) => (
            <Link key={c.en} to="/" className="shahd-cat">
              <span className="hex">
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <path d="M50 4 L92 28 L92 72 L50 96 L8 72 L8 28 Z" />
                </svg>
                <span className="ic">{HONEY_ICONS[c.k]}</span>
              </span>
              <strong>
                <span className="ar">{c.ar}</span>
                <span className="en">{c.en}</span>
              </strong>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
});
