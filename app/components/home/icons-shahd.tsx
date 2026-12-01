import type { ReactElement } from 'react';

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.3, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** أيقونات عسل SVG محلية. */
export const HONEY_ICONS: Record<string, ReactElement> = {
  jar: (<svg viewBox="0 0 64 64" {...S}><rect x="16" y="6" width="32" height="9" rx="2" /><path d="M18 15q-6 6-6 16v18q0 9 8 9h24q8 0 8-9V31q0-10-6-16z" /><rect x="20" y="30" width="24" height="16" rx="3" /></svg>),
  comb: (<svg viewBox="0 0 64 64" {...S}><path d="M32 6l11 6v12l-11 6-11-6V12zM21 30l11 6v12l-11 6-11-6V36zM43 30l11 6v12l-11 6-11-6V36z" /></svg>),
  bee: (<svg viewBox="0 0 64 64" {...S}><ellipse cx="32" cy="38" rx="12" ry="15" /><path d="M20 34h24M21 44h22M26 24q-12-14-16-6t16 6zM38 24q12-14 16-6t-16 6zM28 52l4 6 4-6M28 23l-4-8M36 23l4-8" /></svg>),
  drop: (<svg viewBox="0 0 64 64" {...S}><path d="M32 6q-18 22-18 34a18 18 0 0036 0Q50 28 32 6z" /><path d="M24 40q0 8 8 10" /></svg>),
  flower: (<svg viewBox="0 0 64 64" {...S}><circle cx="32" cy="28" r="6" /><path d="M32 22q-8-14 0-14t0 14zM38 28q14-8 14 0t-14 0zM32 34q8 14 0 14t0-14zM26 28q-14 8-14 0t14 0zM32 34v22M32 46q-10-2-12-8" /></svg>),
  spoon: (<svg viewBox="0 0 64 64" {...S}><path d="M22 6h20v10q0 8-6 12v6h-8v-6q-6-4-6-12zM32 34v24M26 14h12" /></svg>),
  hive: (<svg viewBox="0 0 64 64" {...S}><path d="M20 12h24q8 0 8 8t-8 8H20q-8 0-8-8t8-8zM18 28h28q8 0 8 8t-8 8H18q-8 0-8-8t8-8zM22 44h20q6 0 6 6t-6 6H22q-6 0-6-6t6-6z" /><circle cx="32" cy="50" r="2" /></svg>),
  leaf: (<svg viewBox="0 0 64 64" {...S}><path d="M10 54Q8 14 54 10q2 44-38 44zM10 54L36 28" /></svg>),
};
