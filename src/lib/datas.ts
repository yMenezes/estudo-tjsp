/** Datas sempre no fuso local do navegador, no formato AAAA-MM-DD. */
export function hojeISO(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${dia}`;
}

export function parseISO(s: string): Date {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function somarDias(iso: string, dias: number): string {
  const d = parseISO(iso);
  d.setDate(d.getDate() + dias);
  return hojeISO(d);
}

export function diasEntre(deISO: string, ateISO: string): number {
  const ms = parseISO(ateISO).getTime() - parseISO(deISO).getTime();
  return Math.round(ms / 86_400_000);
}

const fmtLongo = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
const fmtCurto = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit' });
const fmtDiaMes = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short' });

export const dataLonga = (iso: string) => fmtLongo.format(parseISO(iso));
export const dataCurta = (iso: string) => fmtCurto.format(parseISO(iso));
export const diaMes = (iso: string) => fmtDiaMes.format(parseISO(iso)).replace('.', '');

export function quandoFoi(isoDataHora: string): string {
  const dia = hojeISO(new Date(isoDataHora));
  const d = diasEntre(dia, hojeISO());
  if (d <= 0) return 'hoje';
  if (d === 1) return 'ontem';
  if (d < 7) return `há ${d} dias`;
  return dataCurta(dia);
}
