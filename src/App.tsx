import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import { StoreProvider, useStore } from './lib/store';
import { Layout } from './components/Layout';
import { Hoje } from './pages/Hoje';
import { Materias, Disciplina } from './pages/Materias';
import { Topico } from './pages/Topico';
import { Questoes } from './pages/Questoes';
import { Revisao } from './pages/Revisao';
import { Cronograma } from './pages/Cronograma';
import { Anotacoes } from './pages/Anotacoes';
import { Redacao, RedacaoTema } from './pages/Redacao';
import { Prova } from './pages/Prova';
import { Conta, Mais } from './pages/Conta';
import { Login, NovaSenha } from './pages/Login';

function Portao() {
  const { modo, email, pronto, recuperandoSenha } = useStore();
  if (modo === 'nuvem' && email === undefined) return <p className="tela-login muted">Carregando…</p>;
  if (recuperandoSenha) return <NovaSenha />;
  if (modo === 'nuvem' && email === null) return <Login />;
  if (!pronto) return <p className="tela-login muted">Carregando…</p>;
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Hoje />} />
        <Route path="materias" element={<Materias />} />
        <Route path="materias/:id" element={<Disciplina />} />
        <Route path="topico/:id" element={<Topico />} />
        <Route path="questoes" element={<Questoes />} />
        <Route path="revisao" element={<Revisao />} />
        <Route path="cronograma" element={<Cronograma />} />
        <Route path="anotacoes" element={<Anotacoes />} />
        <Route path="redacao" element={<Redacao />} />
        <Route path="redacao/:id" element={<RedacaoTema />} />
        <Route path="prova" element={<Prova />} />
        <Route path="conta" element={<Conta />} />
        <Route path="mais" element={<Mais />} />
        <Route path="*" element={<main className="conteudo"><h1>Página não encontrada</h1><Link to="/">Voltar para o início</Link></main>} />
      </Route>
    </Routes>
  );
}

export function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Portao />
      </BrowserRouter>
    </StoreProvider>
  );
}
