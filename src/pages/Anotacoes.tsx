import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getTopico, getDisciplina } from '../data/conteudo';
import { useStore } from '../lib/store';
import { quandoFoi } from '../lib/datas';
import { NotaEditor } from '../components/NotaEditor';

interface Nota { texto: string; atualizado: string }

export function Anotacoes() {
  const { dados } = useStore();
  const [busca, setBusca] = useState('');
  const notas = Object.entries(dados)
    .filter(([k, v]) => k.startsWith('nota:') && k !== 'nota:geral' && (v as Nota).texto?.trim())
    .map(([k, v]) => ({ id: k.slice(5), ...(v as Nota) }))
    .filter((n) => getTopico(n.id))
    .filter((n) => !busca || n.texto.toLowerCase().includes(busca.toLowerCase()) || getTopico(n.id)!.titulo.toLowerCase().includes(busca.toLowerCase()))
    .sort((a, b) => b.atualizado.localeCompare(a.atualizado));

  return (
    <main className="conteudo conteudo--leitura">
      <div className="cabecalho-pagina">
        <h1>Anotações</h1>
        <p>Um caderno geral e todas as anotações que você fez nos tópicos, no mesmo lugar.</p>
      </div>
      <section className="folha folha-pad" style={{ marginBottom: 22 }}>
        <NotaEditor chave="geral" rotulo="Caderno geral" dica="Metas da semana, dúvidas para pesquisar, recados para você mesma." linhas={8} />
      </section>
      <h2 style={{ fontSize: '1.15rem' }}>Anotações nos tópicos</h2>
      <div className="campo">
        <label htmlFor="busca" className="sr-only">Buscar nas anotações</label>
        <input id="busca" type="search" placeholder="Buscar nas anotações" value={busca} onChange={(e) => setBusca(e.target.value)} />
      </div>
      {notas.length === 0 ? (
        <p className="muted">
          {busca ? 'Nada encontrado.' : 'Você ainda não fez anotações nos tópicos. Em cada tópico há uma aba "Minhas anotações".'}
        </p>
      ) : (
        <div className="folha">
          {notas.map((n) => {
            const t = getTopico(n.id)!;
            return (
              <Link key={n.id} to={`/topico/${n.id}?aba=anotacoes`} className="nota-item">
                <strong>{t.titulo}</strong>
                <span className="pequeno muted"> · {getDisciplina(t.disciplina).nome} · {quandoFoi(n.atualizado)}</span>
                <p className="previa">{n.texto}</p>
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}
