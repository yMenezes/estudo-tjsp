import { useState, type FormEvent } from 'react';
import { supabase, PERMITIR_CADASTRO } from '../lib/supabase';
import { useStore } from '../lib/store';

type Tela = 'entrar' | 'esqueci' | 'cadastro';

const traduzir = (m: string) => {
  if (/invalid login credentials/i.test(m)) return 'E-mail ou senha incorretos.';
  if (/email not confirmed/i.test(m)) return 'Confirme o e-mail pelo link que enviamos antes de entrar.';
  if (/password should be at least/i.test(m)) return 'A senha precisa ter pelo menos 6 caracteres.';
  if (/rate limit/i.test(m)) return 'Muitas tentativas seguidas. Espere alguns minutos e tente de novo.';
  if (/failed to fetch|network/i.test(m)) return 'Sem conexão com a internet. Verifique e tente de novo.';
  return m;
};

export function Login() {
  const [tela, setTela] = useState<Tela>('entrar');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [msg, setMsg] = useState<{ tipo: 'erro' | 'info'; texto: string } | null>(null);
  const [enviando, setEnviando] = useState(false);

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setEnviando(true);
    setMsg(null);
    try {
      if (tela === 'entrar') {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password: senha });
        if (error) setMsg({ tipo: 'erro', texto: traduzir(error.message) });
      } else if (tela === 'cadastro') {
        const { error } = await supabase.auth.signUp({ email: email.trim(), password: senha });
        if (error) setMsg({ tipo: 'erro', texto: traduzir(error.message) });
        else setMsg({ tipo: 'info', texto: 'Conta criada. Se for pedido, confirme pelo e-mail e depois entre.' });
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: window.location.origin });
        if (error) setMsg({ tipo: 'erro', texto: traduzir(error.message) });
        else setMsg({ tipo: 'info', texto: 'Se o e-mail estiver cadastrado, você vai receber um link para criar uma nova senha.' });
      }
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main className="tela-login">
      <form className="folha caixa-login" onSubmit={enviar}>
        <p className="marca" style={{ marginBottom: 18 }}><span className="marca-selo" aria-hidden="true" /> Estudo TJSP</p>
        <h1>{tela === 'esqueci' ? 'Recuperar senha' : tela === 'cadastro' ? 'Criar conta' : 'Entrar'}</h1>
        <p className="muted">
          {tela === 'esqueci'
            ? 'Digite seu e-mail para receber o link de nova senha.'
            : 'Preparação para Escrevente Técnico Judiciário do TJSP. Seu progresso fica salvo na sua conta.'}
        </p>
        <div className="campo">
          <label htmlFor="email">E-mail</label>
          <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        {tela !== 'esqueci' && (
          <div className="campo">
            <label htmlFor="senha">Senha</label>
            <input id="senha" type="password" autoComplete={tela === 'cadastro' ? 'new-password' : 'current-password'} required minLength={6} value={senha} onChange={(e) => setSenha(e.target.value)} />
          </div>
        )}
        {msg && <p className={`aviso ${msg.tipo === 'erro' ? 'aviso--erro' : 'aviso--info'}`} role="alert">{msg.texto}</p>}
        <button className="botao botao--cheio" disabled={enviando}>
          {enviando ? 'Aguarde…' : tela === 'esqueci' ? 'Enviar link' : tela === 'cadastro' ? 'Criar conta' : 'Entrar'}
        </button>
        <div className="linha-botoes" style={{ marginTop: 12, justifyContent: 'center' }}>
          {tela !== 'entrar' && <button type="button" className="botao botao--sutil" onClick={() => { setTela('entrar'); setMsg(null); }}>Voltar para entrar</button>}
          {tela === 'entrar' && <button type="button" className="botao botao--sutil" onClick={() => { setTela('esqueci'); setMsg(null); }}>Esqueci a senha</button>}
          {tela === 'entrar' && PERMITIR_CADASTRO && <button type="button" className="botao botao--sutil" onClick={() => { setTela('cadastro'); setMsg(null); }}>Criar conta</button>}
        </div>
      </form>
    </main>
  );
}

export function NovaSenha() {
  const { setRecuperandoSenha } = useStore();
  const [senha, setSenha] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const salvar = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    const { error } = await supabase.auth.updateUser({ password: senha });
    if (error) setMsg(traduzir(error.message));
    else setRecuperandoSenha(false);
  };
  return (
    <main className="tela-login">
      <form className="folha caixa-login" onSubmit={salvar}>
        <h1>Nova senha</h1>
        <div className="campo">
          <label htmlFor="nova">Nova senha</label>
          <input id="nova" type="password" autoComplete="new-password" minLength={6} required value={senha} onChange={(e) => setSenha(e.target.value)} />
        </div>
        {msg && <p className="aviso aviso--erro" role="alert">{msg}</p>}
        <button className="botao botao--cheio">Salvar nova senha</button>
      </form>
    </main>
  );
}
