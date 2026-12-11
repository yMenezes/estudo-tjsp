import { Link } from 'react-router-dom';
import { CRONOGRAMA, DATA_PROVA, type ItemPlano, type Semana } from '../data/cronograma';
import { getTopico, getDisciplina } from '../data/conteudo';
import { DISCIPLINAS } from '../data/prova';
import { useStore } from '../lib/store';
import { dataCurta, dataLonga, diaMes, hojeISO } from '../lib/datas';
import {
  cardsParaHoje, coberturaProva, contagemTopicos, diasParaProva, diasSeguidos, estadoTopico, revisoesPendentes,
  todasRespostas, useAcoes, progressoDisciplina,
} from '../lib/progresso';
import { Incidencia } from '../components/Incidencia';

export function semanaAtual(hoje = hojeISO()): { semana: Semana; antes: boolean } | null {
  if (hoje < CRONOGRAMA[0].inicio) return { semana: CRONOGRAMA[0], antes: true };
  const s = CRONOGRAMA.find((x) => hoje >= x.inicio && hoje <= x.fim);
  return s ? { semana: s, antes: false } : null;
}

export function ItemDaPauta({ item }: { item: ItemPlano }) {
  const { dados } = useStore();
  const { setStatus, marcarItemPlano } = useAcoes();
  const plano = (dados.plano as Record<string, string> | undefined) ?? {};
  const t = item.topico ? getTopico(item.topico) : undefined;
  const feito = t ? estadoTopico(dados, t.id).status === 'estudado' : Boolean(plano[item.id]);
  const idCheck = `chk-${item.id}`;

  const alternar = () => {
    if (t) setStatus(t.id, feito ? 'estudando' : 'estudado');
    else marcarItemPlano(item.id, !feito);
  };

  return (
    <div className={`item-pauta${feito ? ' feito' : ''}`}>
      <input id={idCheck} type="checkbox" className="check" checked={feito} onChange={alternar} aria-label={feito ? 'Desmarcar como feito' : 'Marcar como feito'} />
      <div className="texto">
        {t ? (
          <>
            <Link to={`/topico/${t.id}`}>{t.titulo}</Link>
            <div className="pequeno muted" style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 12px', marginTop: 2 }}>
              <span>{getDisciplina(t.disciplina).nome}</span>
              <Incidencia t={t} />
            </div>
          </>
        ) : item.rota ? (
          <Link to={item.rota}>{item.texto}</Link>
        ) : (
          <span className="rot">{item.texto}</span>
        )}
      </div>
    </div>
  );
}

export function Hoje() {
  const { dados } = useStore();
  const { concluirRevisao } = useAcoes();
  const hoje = hojeISO();
  const faltam = diasParaProva();
  const atual = semanaAtual(hoje);
  const revisoes = revisoesPendentes(dados);
  const cards = cardsParaHoje(dados);
  const { estudados, total } = contagemTopicos(dados);
  const respostas = todasRespostas(dados);
  const acertos = respostas.filter((r) => r.ok).length;
  const cobertura = coberturaProva(dados);
  const seguidos = diasSeguidos(dados);
  const comecou = respostas.length > 0 || estudados > 0 || Object.keys(dados).some((k) => k.startsWith('topico:'));

  return (
    <main className="conteudo">
      <div className="pauta-cabeca">
        <h1>Pauta de hoje</h1>
        <span className="contagem">
          {faltam > 0 ? (
            <>Faltam <strong>{faltam}</strong> dias para a prova ({dataCurta(DATA_PROVA)})</>
          ) : faltam === 0 ? (
            <strong>Hoje é o dia da prova. Boa prova!</strong>
          ) : (
            <>A prova foi em {dataCurta(DATA_PROVA)}.</>
          )}
        </span>
      </div>
      <p className="muted" style={{ textTransform: 'none' }}>{dataLonga(hoje)}</p>

      {!comecou && (
        <div className="aviso aviso--info" style={{ margin: '14px 0 20px' }}>
          <strong>Como usar:</strong> a cada semana aparecem aqui os tópicos do cronograma, do que mais cai para o que menos cai.
          Em cada tópico, leia o resumo, faça as questões e marque como <em>Estudado</em>. Os flashcards e as revisões
          aparecem sozinhos nos dias certos. Tudo fica salvo na sua conta.
        </div>
      )}

      <div className="grade grade--2" style={{ marginTop: 18 }}>
        <section aria-labelledby="h-semana">
          {atual ? (
            <>
              <h2 id="h-semana" style={{ fontSize: '1.15rem' }}>
                Semana {atual.semana.n} de 13: {atual.semana.titulo}
              </h2>
              {atual.antes && <p className="pequeno" style={{ margin: '-4px 0 6px' }}><strong>Começa na segunda-feira, {diaMes(atual.semana.inicio)}.</strong> Se quiser, já pode adiantar.</p>}
              {atual.semana.nota && <p className="muted pequeno">{atual.semana.nota}</p>}
              <div className="folha">
                {atual.semana.itens.map((it) => <ItemDaPauta key={it.id} item={it} />)}
              </div>
              <p className="pequeno" style={{ marginTop: 10 }}>
                <Link to="/cronograma">Ver o cronograma completo</Link>
              </p>
            </>
          ) : (
            <div className="folha folha-pad">
              <h2>Ciclo de estudos concluído</h2>
              <p>O cronograma terminou. Continue fazendo questões e revisando os flashcards.</p>
            </div>
          )}
        </section>

        <aside className="grade" aria-label="Revisões e números">
          <section className="folha folha-pad" aria-labelledby="h-rev">
            <h2 id="h-rev" style={{ fontSize: '1.1rem' }}>Revisões de hoje</h2>
            {cards.length > 0 ? (
              <p><Link className="botao botao--cheio" to="/revisao">Revisar {cards.length} flashcards</Link></p>
            ) : (
              <p className="muted pequeno">Nenhum flashcard pendente. Eles aparecem quando você começa um tópico.</p>
            )}
            {revisoes.length > 0 && (
              <>
                <p className="pequeno" style={{ marginBottom: 6 }}>Reler o resumo (revisão programada):</p>
                <ul className="lista-topicos">
                  {revisoes.map((t) => (
                    <li key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0' }}>
                      <Link to={`/topico/${t.id}`} style={{ flex: 1 }}>{t.titulo}</Link>
                      <button className="botao botao--sec" style={{ minHeight: 38, padding: '4px 12px' }} onClick={() => concluirRevisao(t.id)}>
                        Revisei
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <section aria-label="Seus números" className="numeros" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
            <div className="folha numero"><b>{Math.round(cobertura * 100)}%</b><span>da prova estudada (pelo peso de cada matéria)</span></div>
            <div className="folha numero"><b>{estudados}/{total}</b><span>tópicos estudados</span></div>
            <div className="folha numero">
              <b>{respostas.length ? `${Math.round((acertos / respostas.length) * 100)}%` : '—'}</b>
              <span>de acerto em {respostas.length} respostas</span>
            </div>
            <div className="folha numero"><b>{seguidos}</b><span>{seguidos === 1 ? 'dia seguido' : 'dias seguidos'} estudando</span></div>
          </section>

          <section className="folha folha-pad" aria-labelledby="h-mat">
            <h2 id="h-mat" style={{ fontSize: '1.1rem' }}>Por matéria</h2>
            <div style={{ display: 'grid', gap: 10 }}>
              {DISCIPLINAS.map((d) => {
                const p = progressoDisciplina(dados, d.id);
                return (
                  <Link key={d.id} to={`/materias/${d.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: 4 }}>
                      <span>{d.nome}</span>
                      <span className="muted">{p.estudados}/{p.total}</span>
                    </div>
                    <div className="barra"><i style={{ width: `${p.pct * 100}%` }} /></div>
                  </Link>
                );
              })}
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
