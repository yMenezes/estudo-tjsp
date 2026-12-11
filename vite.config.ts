import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { validarConfigSupabase } from './src/lib/configSupabase.ts';

export default defineConfig(({ command, mode }) => {
  if (command === 'build') {
    // loadEnv junta os arquivos .env com as variáveis do ambiente (as da Vercel entram aqui).
    const env = loadEnv(mode, process.cwd(), 'VITE_');
    const config = validarConfigSupabase(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY);

    if (config.tipo === 'erro') {
      throw new Error(`\n\n[Estudo TJSP] Configuração do Supabase inválida, build interrompido:\n${config.mensagem}\n`);
    }
    if (config.tipo === 'local' && process.env.VERCEL) {
      throw new Error(
        '\n\n[Estudo TJSP] Na Vercel, cadastre VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY em Settings > Environment Variables. ' +
          'Sem elas o app salvaria só no navegador e não sincronizaria entre aparelhos.\n',
      );
    }
  }

  return {
    plugins: [react()],
    build: { chunkSizeWarningLimit: 1200 },
  };
});
