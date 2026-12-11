import { Link } from 'react-router-dom';
import { useStore } from '../lib/store';
import { hojeISO } from '../lib/datas';
import { IndicadorSincronia, LINKS_EXTRAS } from '../components/Layout';

export function Conta() {
  const { modo, email, sair, dados } = useStore();

  const exportar = () => {
    const blob = new Blob([JSON.stringify({ exportadoEm: new Date().toISOString(), dados }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `estudo-tjsp-backup-${hojeISO()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <main className="conteudo conteudo--leitura">
      <h1>Conta</h1>
      <section className="folha folha-pad" style={{ marginBottom: 18 }}>
        {modo === 'nuvem' ? (
          <>
            <p>Conectada como <strong>{email}</strong>.</p>
            <p className="muted pequeno">
              Seu progresso, anotações e respostas ficam salvos na nuvem. Entre com o mesmo e-mail no celular ou no
              computador e tudo aparece igual.
            </p>
            <p><IndicadorSincronia /></p>
            <button className="botao botao--perigo" onClick={() => void sair()}>Sair desta conta</button>
          </>
        ) : (
          <>
            <p><strong>Modo local.</strong> O progresso fica salvo só neste navegador.</p>
            <p className="muted pequeno">
              Para sincronizar entre aparelhos, configure o Supabase (veja o README do projeto). Se limpar os dados do
              navegador, o progresso some — faça um backup abaixo de vez em quando.
            </p>
          </>
        )}
      </section>
      <section className="folha folha-pad" style={{ marginBottom: 18 }}>
        <h2 style={{ fontSize: '1.1rem' }}>Backup</h2>
        <p className="muted pequeno">Baixa um arquivo com todo o seu progresso, anotações e redações.</p>
        <button className="botao botao--sec" onClick={exportar}>Baixar backup</button>
      </section>
      <section className="folha folha-pad">
        <h2 style={{ fontSize: '1.1rem' }}>Usar como aplicativo no celular</h2>
        <p className="pequeno">
          <strong>Android (Chrome):</strong> abra o site, toque nos três pontinhos e em "Adicionar à tela inicial".<br />
          <strong>iPhone (Safari):</strong> toque no botão de compartilhar e em "Adicionar à Tela de Início".
        </p>
      </section>
    </main>
  );
}

export function Mais() {
  return (
    <main className="conteudo conteudo--leitura">
      <h1>Mais</h1>
      <div className="folha">
        {LINKS_EXTRAS.map(({ to, rotulo, Icone }) => (
          <Link key={to} to={to} className="nota-item" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Icone width={22} height={22} /> <strong>{rotulo}</strong>
          </Link>
        ))}
      </div>
    </main>
  );
}
