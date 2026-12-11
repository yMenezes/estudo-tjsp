import { CRONOGRAMA } from '../data/cronograma';
import { getTopico } from '../data/conteudo';
import { useStore } from '../lib/store';
import { dataCurta, hojeISO } from '../lib/datas';
import { estadoTopico } from '../lib/progresso';
import { ItemDaPauta } from './Hoje';

export function Cronograma() {
  const { dados } = useStore();
  const hoje = hojeISO();
  const plano = (dados.plano as Record<string, string> | undefined) ?? {};
  return (
    <main className="conteudo conteudo--leitura">
      <div className="cabecalho-pagina">
        <h1>Cronograma até a prova</h1>
        <p>
          13 semanas, de 14 de dezembro a 14 de março. O que mais caiu nas provas anteriores vem primeiro; semanas de
          feriado são mais leves; as duas últimas são de revisão e simulados. Atrasou? Tudo bem: siga para a semana atual
          e recupere os tópicos pendentes quando der, começando pelos que "caem muito".
        </p>
      </div>
      {CRONOGRAMA.map((s) => {
        const atual = hoje >= s.inicio && hoje <= s.fim;
        const feitos = s.itens.filter((i) => (i.topico ? estadoTopico(dados, i.topico).status === 'estudado' : Boolean(plano[i.id]))).length;
        return (
          <section key={s.n} className={`folha semana${atual ? ' atual' : ''}`} aria-labelledby={`sem-${s.n}`}>
            <div className="semana-cabeca">
              <h3 id={`sem-${s.n}`}>
                Semana {s.n}: {s.titulo}
                {atual && <span className="selo-atual">esta semana</span>}
              </h3>
              <span className="datas">
                {dataCurta(s.inicio)} a {dataCurta(s.fim)} · {feitos}/{s.itens.length} feitos
              </span>
            </div>
            {s.nota && <p className="nota-semana">{s.nota}</p>}
            <div>{s.itens.map((i) => (i.topico && !getTopico(i.topico) ? null : <ItemDaPauta key={i.id} item={i} />))}</div>
          </section>
        );
      })}
    </main>
  );
}
