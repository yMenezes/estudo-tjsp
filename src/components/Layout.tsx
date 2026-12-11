import { NavLink, Outlet, Link } from 'react-router-dom';
import { useStore, type Sincronia } from '../lib/store';
import {
  IconeConta, IconeCronograma, IconeHoje, IconeMais, IconeMaterias, IconeNotas, IconeProva, IconeQuestoes, IconeRedacao, IconeRevisao,
} from './Icones';

const SINC_TEXTO: Record<Sincronia, string> = {
  local: 'Salvo neste aparelho',
  ok: 'Tudo salvo',
  salvando: 'Salvando…',
  erro: 'Erro ao salvar, tentando de novo',
  offline: 'Sem internet: salvo no aparelho',
};

export function IndicadorSincronia() {
  const { sincronia } = useStore();
  return (
    <span className={`sinc ${sincronia}`} role="status" aria-live="polite">
      {SINC_TEXTO[sincronia]}
    </span>
  );
}

const principais = [
  { to: '/', rotulo: 'Hoje', Icone: IconeHoje, end: true },
  { to: '/materias', rotulo: 'Matérias', Icone: IconeMaterias },
  { to: '/questoes', rotulo: 'Questões', Icone: IconeQuestoes },
  { to: '/revisao', rotulo: 'Flashcards', Icone: IconeRevisao },
];

const extras = [
  { to: '/cronograma', rotulo: 'Cronograma', Icone: IconeCronograma },
  { to: '/redacao', rotulo: 'Redação', Icone: IconeRedacao },
  { to: '/anotacoes', rotulo: 'Anotações', Icone: IconeNotas },
  { to: '/prova', rotulo: 'Sobre a prova', Icone: IconeProva },
  { to: '/conta', rotulo: 'Conta', Icone: IconeConta },
];

function Marca() {
  return (
    <Link to="/" className="marca">
      <span className="marca-selo" aria-hidden="true" />
      Estudo TJSP
    </Link>
  );
}

export function Layout() {
  return (
    <div className="app">
      <nav className="trilho" aria-label="Navegação principal">
        <Marca />
        {principais.map(({ to, rotulo, Icone, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => `item${isActive ? ' ativo' : ''}`}>
            <Icone /> {rotulo}
          </NavLink>
        ))}
        <div className="separador" />
        {extras.map(({ to, rotulo, Icone }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `item${isActive ? ' ativo' : ''}`}>
            <Icone /> {rotulo}
          </NavLink>
        ))}
        <div className="rodape-trilho">
          <IndicadorSincronia />
        </div>
      </nav>

      <div>
        <header className="barra-topo">
          <Marca />
          <IndicadorSincronia />
        </header>
        <Outlet />
      </div>

      <nav className="nav-baixo" aria-label="Navegação principal">
        {principais.map(({ to, rotulo, Icone, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive ? 'ativo' : '')}>
            <Icone /> {rotulo}
          </NavLink>
        ))}
        <NavLink to="/mais" className={({ isActive }) => (isActive ? 'ativo' : '')}>
          <IconeMais /> Mais
        </NavLink>
      </nav>
    </div>
  );
}

export const LINKS_EXTRAS = extras;
