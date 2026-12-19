import { BarChart3, MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from './WhatsAppButton';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-8 md:flex-row md:justify-between md:text-left">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-500">
            <BarChart3 className="h-5 w-5 text-slate-950" />
          </span>
          <div>
            <p className="font-semibold text-white">Vinícius Análise de Dados & Business Intelligence</p>
            <p className="text-sm text-slate-400">Transformando dados em resultados</p>
          </div>
        </div>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-emerald-400/50 hover:text-emerald-400"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp: +55 11 98325-8007
        </a>
      </div>
      <div className="mx-auto mt-8 max-w-7xl border-t border-white/5 px-4 pt-6 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
        © 2026 Todos os direitos reservados.
      </div>
    </footer>
  );
}
