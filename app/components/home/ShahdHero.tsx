import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { HONEY_ICONS } from './icons-shahd';

export interface ShahdHeroData {
  title?: string;
  subtitle?: string;
  description?: string;
  button_text?: string;
  button_url?: string;
  second_button_text?: string;
  second_button_url?: string;
  [key: string]: unknown;
}

const HEX = 'M50 4 L92 28 L92 72 L50 96 L8 72 L8 28 Z';

/** سداسيات قرص العسل كزخرفة، SVG محلي. */
function Honeycomb() {
  const cells = [
    [0, 0], [1, 0], [2, 0], [0.5, 1], [1.5, 1], [2.5, 1], [0, 2], [1, 2], [2, 2],
  ];
  return (
    <svg className="shahd-comb" viewBox="0 0 390 380" role="img" aria-label="Honeycomb">
      {cells.map(([x, y], i) => (
        <g key={i} transform={`translate(${x * 104 + 14} ${y * 92 + 8}) scale(1.02)`}>
          <g className="shahd-comb__cell" style={{ ['--i' as string]: i }}>
            <path d={HEX} fill={i % 3 === 0 ? '#E0A526' : i % 3 === 1 ? '#c98f12' : '#f0c05a'} stroke="#4A2E14" strokeWidth="3" strokeLinejoin="round" />
          </g>
        </g>
      ))}
      <g transform="translate(150 150)"><g className="shahd-comb__jar" fill="none" stroke="#4A2E14" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-34 -42h68v-14h-68zM-30 -42q-12 10-12 28v40q0 18 16 18h52q16 0 16-18v-40q0-18-12-28z" fill="#FFF8E7" />
        <path d="M-32 -8h64v34h-64z" fill="#E0A526" />
      </g></g>
    </svg>
  );
}

export const ShahdHero = memo(function ShahdHero({ data }: { data: ShahdHeroData }) {
  const title = data.title || 'عسل طبيعي من المنحل لبيتك';
  return (
    <section className="shahd-hero" aria-label={title}>
      <div className="container shahd-hero__grid">
        <div className="shahd-hero__copy">
          <p className="shahd-hero__seal">{data.subtitle || 'من المنحل مباشرة'}</p>
          <h1 className="shahd-hero__title">{title}</h1>
          {data.description && <p className="shahd-hero__desc">{data.description}</p>}
          <div className="shahd-hero__actions">
            {data.button_text?.trim() && (
              <Link to={data.button_url || '#'} className="shahd-btn shahd-btn--amber">
                {data.button_text}
              </Link>
            )}
            {data.second_button_text?.trim() && (
              <Link to={data.second_button_url || '#'} className="shahd-btn shahd-btn--line">
                {data.second_button_text}
              </Link>
            )}
          </div>
          <ul className="shahd-hero__facts">
            <li>
              <span className="ic">{HONEY_ICONS.drop}</span>
              <span className="ar">غير مخلوط</span>
              <span className="en">Unblended</span>
            </li>
            <li>
              <span className="ic">{HONEY_ICONS.hive}</span>
              <span className="ar">من خلايانا</span>
              <span className="en">From our hives</span>
            </li>
            <li>
              <span className="ic">{HONEY_ICONS.leaf}</span>
              <span className="ar">بدون إضافات</span>
              <span className="en">No additives</span>
            </li>
          </ul>
        </div>
        <div className="shahd-hero__art">
          <Honeycomb />
        </div>
      </div>
    </section>
  );
});
