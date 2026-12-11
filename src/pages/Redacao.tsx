import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CHECKLIST_REDACAO, GUIA_REDACAO, TEMAS_REDACAO } from '../data/redacao';
import { useStore } from '../lib/store';
import { quandoFoi } from '../lib/datas';
import { Markdown } from '../components/Markdown';
import { IconeVoltar } from '../components/Icones';

interface TextoRedacao { texto: string; checks: number[]; atualizado: string }

/** Folha de prova tem por volta de 70 a 80 caracteres por linha escrita à mão. */
const CARACTERES_POR_LINHA = 75;
const estimarLinhas = (t: string) => t.split('\n').reduce((a, p) => a + Math.max(p.trim() ? 1 : 0, Math.ceil(p.length / CARACTERES_POR_LINHA)), 0);

export function Redacao() {
  const { dados } = useStore();
  return (
    <main className="conteudo conteudo--leitura">
      <div className="cabecalho-pagina">
        <h1>Redação</h1>
        <p>
          A redação elimina quem tira menos de 24 pontos (de 40). Treine à mão, em folha pautada, e depois passe a limpo
          aqui para guardar e conferir com a lista de autocorreção.
        </p>
      </div>
      <details className="folha folha-pad" style={{ marginBottom: 22 }}>
        <summary style={{ cursor: 'pointer', fontWeight: 700 }}>Guia: como a redação é corrigida e como escrever</summary>
        <div style={{ marginTop: 14 }}><Markdown texto={GUIA_REDACAO} /></div>
      </details>
      <h2 style={{ fontSize: '1.15rem' }}>Temas para praticar</h2>
      <div className="folha">
        {TEMAS_REDACAO.map((t) => {
          const r = dados[`redacao:${t.id}`] as TextoRedacao | undefined;
          return (
            <Link key={t.id} to={`/redacao/${t.id}`} className="nota-item">
              <strong>{t.titulo}</strong>
              {r?.texto?.trim() && <span className="pequeno muted"> · escrita {quandoFoi(r.atualizado)}, ~{estimarLinhas(r.texto)} linhas</span>}
              <p className="previa">{t.proposta}</p>
            </Link>
          );
        })}
      </div>
    </main>
  );
}

export function RedacaoTema() {
  const { id = '' } = useParams();
  const { dados, set, marcarAtividade } = useStore();
  const tema = TEMAS_REDACAO.find((t) => t.id === id);
  const chave = `redacao:${id}`;
  const salvo = (dados[chave] as TextoRedacao | undefined) ?? { texto: '', checks: [], atualizado: '' };
  const [texto, setTexto] = useState(salvo.texto);
  const timer = useRef<number | undefined>(undefined);
  const editando = useRef(false);

  useEffect(() => {
    if (!editando.current) setTexto(salvo.texto);
  }, [salvo.texto]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  if (!tema) return <main className="conteudo"><p>Tema não encontrado. <Link to="/redacao">Voltar</Link></p></main>;

  const salvar = (patch: Partial<TextoRedacao>) => set(chave, { ...salvo, ...patch, atualizado: new Date().toISOString() });
  const aoDigitar = (v: string) => {
    editando.current = true;
    setTexto(v);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      salvar({ texto: v });
      marcarAtividade();
      editando.current = false;
    }, 800);
  };
  const linhas = estimarLinhas(texto);
  const palavras = texto.trim() ? texto.trim().split(/\s+/).length : 0;
  const alternarCheck = (i: number) =>
    salvar({ checks: salvo.checks.includes(i) ? salvo.checks.filter((x) => x !== i) : [...salvo.checks, i] });

  return (
    <main className="conteudo conteudo--leitura">
      <Link to="/redacao" className="voltar"><IconeVoltar /> Redação</Link>
      <h1>{tema.titulo}</h1>
      <div className="folha folha-pad" style={{ marginBottom: 18 }}>
        <p style={{ fontFamily: 'var(--leitura)', fontSize: '1.1rem' }}>
          Escreva um texto dissertativo-argumentativo, em norma-padrão, sobre o tema: <strong>{tema.proposta}</strong>
        </p>
        <p className="pequeno muted" style={{ marginBottom: 4 }}>Ideias para pensar (não copie; use se fizer sentido):</p>
        <ul className="pequeno" style={{ margin: 0 }}>{tema.pistas.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
      <label htmlFor="texto-red" style={{ fontWeight: 700 }}>Seu texto</label>
      <textarea id="texto-red" className="texto" rows={18} value={texto} onChange={(e) => aoDigitar(e.target.value)} style={{ fontFamily: 'var(--leitura)', fontSize: '1.05rem' }} />
      <p className="pequeno" style={{ marginTop: 6 }}>
        {palavras} palavras · cerca de <strong className={linhas > 0 && linhas <= 20 ? 'nok-txt' : linhas >= 25 && linhas <= 30 ? 'ok-txt' : ''}>{linhas} linhas</strong> na folha de prova
        {' '}(meta: 25 a 30). <span className="salvo">{salvo.atualizado ? `Salvo ${quandoFoi(salvo.atualizado)}.` : ''}</span>
      </p>
      <section className="folha folha-pad" style={{ marginTop: 18 }}>
        <h2 style={{ fontSize: '1.1rem' }}>Autocorreção</h2>
        {CHECKLIST_REDACAO.map((c, i) => (
          <label key={c} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '6px 0', cursor: 'pointer' }}>
            <input type="checkbox" className="check" checked={salvo.checks.includes(i)} onChange={() => alternarCheck(i)} />
            {c}
          </label>
        ))}
      </section>
    </main>
  );
}
