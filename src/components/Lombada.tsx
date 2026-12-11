import type { Topico } from '../data/types';
import { useStore } from '../lib/store';
import { estadoTopico } from '../lib/progresso';

/** Uma faixa por tópico, colorida pelo status — a "lombada" da matéria. */
export function Lombada({ topicos }: { topicos: Topico[] }) {
  const { dados } = useStore();
  return (
    <div className="lombada" aria-hidden="true">
      {topicos.map((t) => (
        <span key={t.id} className={estadoTopico(dados, t.id).status} />
      ))}
    </div>
  );
}
