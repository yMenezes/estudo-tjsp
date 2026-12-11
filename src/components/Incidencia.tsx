import type { Topico } from '../data/types';
import { PESO_TEXTO } from '../data/conteudo';

const ANOS = [2023, 2024, 2025] as const;

/** Três quadradinhos (provas de 2023, 2024 e 2025): vermelho = o assunto caiu naquela prova. */
export function Incidencia({ t, compacta = false }: { t: Topico; compacta?: boolean }) {
  const desc = ANOS.map((a) => `${a}: ${t.incidencia[a]} ${t.incidencia[a] === 1 ? 'questão' : 'questões'}`).join('; ');
  return (
    <span className={`incid incid--${t.peso}`} title={`Questões sobre o tema nas provas — ${desc}`}>
      {!compacta && <span className="incid-rotulo">{PESO_TEXTO[t.peso]}</span>}
      <span className="incid-anos" aria-label={`Caiu nas provas: ${desc}`}>
        {ANOS.map((a) => (
          <span key={a} className={t.incidencia[a] > 0 ? 'caiu' : ''}>
            {String(a).slice(2)}
          </span>
        ))}
      </span>
    </span>
  );
}
