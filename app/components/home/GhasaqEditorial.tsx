import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { getCdnImageSrcSet, getCdnImageUrl } from '@salla.sa/twilight-theme-engine/utils/cdn-image';

const WIDTHS = [480, 640, 828, 1080] as const;

export interface GhasaqEditorialData {
  title?: string;
  subtitle?: string;
  description?: string;
  image?: string;
  image_alt?: string;
  button_text?: string;
  button_url?: string;
  reverse?: boolean;
  bg_color?: string;
  text_color?: string;
  show_ornament?: boolean;
  position?: number;
  [key: string]: unknown;
}

/**
 * البانر الإفتتاحي بتوقيع «غسق»: نص تحريري بجوار صورة بإطار ذهبي.
 * كل شيء قابل للتعديل من لوحة التاجر (twilight.json: home.ghasaq-editorial).
 */
export const GhasaqEditorial = memo(function GhasaqEditorial({ data }: { data: GhasaqEditorialData }) {
  const image = data.image;
  const reverse = Boolean(data.reverse);
  const bg = data.bg_color || '#f8f2e9';
  const color = data.text_color || '#241421';

  return (
    <section className="ghasaq-editorial py-10 sm:py-16" style={{ background: bg, color }}>
      <div
        className={`container grid items-center gap-8 md:gap-14 md:grid-cols-2 ${
          reverse ? 'md:[direction:rtl]' : ''
        }`}
      >
        {/* الصورة */}
        <div className="ghasaq-editorial__media relative" style={{ direction: 'ltr' }}>
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[26px] border-2"
            style={{ borderColor: 'var(--ghasaq-gold, #c6a15b)' }}
          />
          {image ? (
            <img
              src={getCdnImageUrl(image, { width: 828 }) ?? image}
              srcSet={getCdnImageSrcSet(image, WIDTHS)}
              sizes="(max-width: 768px) 100vw, 50vw"
              alt={data.image_alt || data.title || ''}
              loading="lazy"
              decoding="async"
              className="relative w-full rounded-[20px] object-cover aspect-[4/5]"
            />
          ) : (
            <div className="relative w-full rounded-[20px] aspect-[4/5] bg-black/10" />
          )}
        </div>

        {/* النص */}
        <div className="ghasaq-editorial__text" style={{ direction: '' }}>
          {data.show_ornament !== false && (
            <span
              aria-hidden="true"
              className="block w-14 h-[3px] rounded mb-5"
              style={{ background: 'var(--ghasaq-gold, #c6a15b)' }}
            />
          )}
          {data.subtitle && (
            <p className="text-sm font-bold tracking-normal mb-2" style={{ color: 'var(--ghasaq-gold-deep, #a8823f)' }}>
              {data.subtitle}
            </p>
          )}
          {data.title && (
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-snug font-bold mb-5" style={{ color }}>
              {data.title}
            </h2>
          )}
          {data.description && (
            <p className="leading-8 opacity-80 mb-7 max-w-xl">{data.description}</p>
          )}
          {data.button_text?.trim() && (
            <Link
              to={data.button_url || '#'}
              className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-bold transition-transform hover:-translate-y-0.5"
              style={{ background: 'var(--ghasaq-gold, #c6a15b)', color: '#241421' }}
            >
              {data.button_text}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
});
