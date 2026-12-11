import type { SVGProps } from 'react';

const base = (p: SVGProps<SVGSVGElement>) => ({
  viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.9,
  strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true, ...p,
});

export const IconeHoje = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><rect x="3.5" y="4.5" width="17" height="16" rx="2" /><path d="M3.5 9.5h17M8 2.8v3.4M16 2.8v3.4M8 14l2.5 2.5L16 12" /></svg>
);
export const IconeMaterias = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M5 4h4v16H5zM10 4h4v16h-4zM15.5 4.6l3.8-1 3.7 15.4-3.8 1z" /></svg>
);
export const IconeQuestoes = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><circle cx="12" cy="12" r="8.5" /><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.6M12 16.8h.01" /></svg>
);
export const IconeRevisao = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><rect x="6" y="3.5" width="13" height="15" rx="2" /><path d="M4 7v12.5a1.5 1.5 0 0 0 1.5 1.5H15M9.5 9h6M9.5 12.5h4" /></svg>
);
export const IconeMais = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M4 6.5h16M4 12h16M4 17.5h16" /></svg>
);
export const IconeCronograma = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M4 5h16M4 12h16M4 19h10" /><circle cx="18" cy="19" r="2" /></svg>
);
export const IconeRedacao = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M14.5 4.5l5 5L9 20H4v-5zM12.5 6.5l5 5" /></svg>
);
export const IconeNotas = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M6 3.5h9l4 4V20a.5.5 0 0 1-.5.5h-12.5a.5.5 0 0 1-.5-.5V4a.5.5 0 0 1 .5-.5zM14.5 3.5V8h4.5M8.5 12h7M8.5 15.5h7" /></svg>
);
export const IconeProva = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M12 3l8.5 4.5L12 12 3.5 7.5zM6.5 9.2v5c0 1.6 2.5 3.3 5.5 3.3s5.5-1.7 5.5-3.3v-5M20.5 7.5v6" /></svg>
);
export const IconeConta = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><circle cx="12" cy="8.5" r="3.8" /><path d="M4.5 20.5c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4" /></svg>
);
export const IconeVoltar = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)} width={18} height={18}><path d="M15 5l-7 7 7 7" /></svg>
);
