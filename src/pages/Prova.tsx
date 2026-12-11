import { Link } from 'react-router-dom';
import { DISCIPLINAS, LINKS_GERAIS, PROVA, PROVAS_ANALISADAS, REGRAS } from '../data/prova';
import { ordenarPorPrioridade, topicosDa, TOPICOS } from '../data/conteudo';
import { Incidencia } from '../components/Incidencia';

export function Prova() {
  const top = ordenarPorPrioridade(TOPICOS).slice(0, 12);
  return (
    <main className="conteudo conteudo--leitura">
      <div className="cabecalho-pagina">
        <h1>Sobre a prova</h1>
        <p>{PROVA.cargo} · {PROVA.edital}</p>
      </div>

      <section className="folha folha-pad" style={{ marginBottom: 18 }}>
        <dl style={{ display: 'grid', gridTemplateColumns: 'max-content 1fr', gap: '8px 18px', margin: 0 }}>
          <dt className="muted">Data</dt><dd style={{ margin: 0 }}><strong>{PROVA.dataTexto}</strong></dd>
          <dt className="muted">Duração</dt><dd style={{ margin: 0 }}>{PROVA.duracao}</dd>
          <dt className="muted">Gabarito</dt><dd style={{ margin: 0 }}>{PROVA.gabarito}</dd>
          <dt className="muted">Vagas</dt><dd style={{ margin: 0 }}>{PROVA.regioes}</dd>
          <dt className="muted">Salário</dt><dd style={{ margin: 0 }}>{PROVA.salario}</dd>
        </dl>
        <p className="pequeno muted" style={{ marginTop: 12, marginBottom: 0 }}>
          Local, horário e eventuais mudanças: sempre confira no site da VUNESP e no edital.
        </p>
      </section>

      <h2>Regras que importam</h2>
      <ul className="leitura" style={{ fontFamily: 'var(--ui)', fontSize: '1rem' }}>{REGRAS.map((r) => <li key={r}>{r}</li>)}</ul>

      <h2>Divisão das 70 questões</h2>
      <div className="leitura">
        <div className="tabela">
          <table>
            <thead><tr><th>Bloco</th><th>Matéria</th><th>Questões</th><th>Tópicos aqui</th></tr></thead>
            <tbody>
              {DISCIPLINAS.map((d) => (
                <tr key={d.id}>
                  <td>{d.bloco}</td>
                  <td><Link to={`/materias/${d.id}`}>{d.nome}</Link></td>
                  <td>{d.questoes}</td>
                  <td>{topicosDa(d.id).length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="pequeno muted">O número por matéria dentro do Bloco II é o da prova de 2025; o edital fixa apenas o total de 30.</p>
      </div>

      <h2>Como a prioridade foi definida</h2>
      <p>Cada tópico do edital foi comparado, questão por questão, com o que caiu em três provas de escrevente da VUNESP:</p>
      <ul>{PROVAS_ANALISADAS.map((p) => <li key={p.ano}><strong>{p.ano}:</strong> {p.descricao}</li>)}</ul>
      <p>
        Os quadradinhos <Incidencia t={TOPICOS[0]} compacta /> mostram em quais dessas provas o assunto caiu. A prova de
        2025 pesa mais, porque tem o mesmo formato da sua. Assuntos que entraram no edital em 2025 (teletrabalho, eproc,
        plano de carreiras, Regimento) só aparecem nessa prova, mas tendem a cair de novo.
      </p>

      <h3>Os 12 tópicos que mais caem</h3>
      <ol className="folha" style={{ padding: '12px 16px 12px 36px' }}>
        {top.map((t) => (
          <li key={t.id} style={{ padding: '6px 0' }}>
            <Link to={`/topico/${t.id}`}>{t.titulo}</Link> <Incidencia t={t} compacta />
          </li>
        ))}
      </ol>

      <h2 style={{ marginTop: 26 }}>Links oficiais</h2>
      <ul className="links-oficiais folha folha-pad">
        {LINKS_GERAIS.map((l) => <li key={l.url}><a href={l.url} target="_blank" rel="noreferrer">{l.label}</a></li>)}
      </ul>
    </main>
  );
}
