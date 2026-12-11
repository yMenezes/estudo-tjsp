import { useEffect, useRef, useState } from 'react';
import { useStore } from '../lib/store';
import { quandoFoi } from '../lib/datas';

interface Nota {
  texto: string;
  atualizado: string;
}

/** Caixa de anotações que salva sozinha enquanto a pessoa digita. */
export function NotaEditor({ chave, rotulo, dica, linhas = 8 }: { chave: string; rotulo: string; dica?: string; linhas?: number }) {
  const { dados, set } = useStore();
  const salva = (dados[`nota:${chave}`] as Nota | undefined) ?? { texto: '', atualizado: '' };
  const [texto, setTexto] = useState(salva.texto);
  const editando = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  // Atualiza se a nota mudou em outro aparelho e a pessoa não está digitando aqui.
  useEffect(() => {
    if (!editando.current) setTexto(salva.texto);
  }, [salva.texto]);

  const aoDigitar = (v: string) => {
    editando.current = true;
    setTexto(v);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      set(`nota:${chave}`, { texto: v, atualizado: new Date().toISOString() });
      editando.current = false;
    }, 700);
  };

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const id = `nota-${chave}`;
  return (
    <div>
      <label htmlFor={id} style={{ fontWeight: 700, display: 'block', marginBottom: 6 }}>
        {rotulo}
      </label>
      {dica && <p className="muted pequeno">{dica}</p>}
      <textarea id={id} className="texto" rows={linhas} value={texto} onChange={(e) => aoDigitar(e.target.value)} />
      <div className="salvo" aria-live="polite">
        {salva.atualizado ? `Salvo ${quandoFoi(salva.atualizado)}` : 'Escreva aqui; salva sozinho.'}
      </div>
    </div>
  );
}
