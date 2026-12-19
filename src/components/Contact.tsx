import { MessageCircle, MapPin, CalendarClock } from 'lucide-react';
import { WhatsAppButton, WHATSAPP_URL } from './WhatsAppButton';
import { Reveal } from './Reveal';

export function Contact() {
  return (
    <section id="contato" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-emerald-950/30 to-slate-950" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <span className="text-sm font-semibold uppercase tracking-widest text-emerald-400">Contato</span>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-5xl">
            Vamos transformar dados em resultados juntos?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-slate-300">
            Clique no botão abaixo e solicite um orçamento sem compromisso.
          </p>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-lg font-semibold text-white transition-colors hover:text-emerald-400"
            >
              <MessageCircle className="h-5 w-5 text-emerald-400" />
              +55 (11) 98325-8007
            </a>
            <span className="hidden h-6 w-px bg-white/20 sm:block" />
            <span className="inline-flex items-center gap-2 text-slate-300">
              <MapPin className="h-5 w-5 text-emerald-400" />
              Atendimento remoto e presencial
            </span>
          </div>
        </Reveal>

        <Reveal delay={250}>
          <div className="mt-10 flex flex-col items-center gap-4">
            <WhatsAppButton label="FALAR NO WHATSAPP" className="px-10 py-4 text-lg" />
            <p className="inline-flex items-center gap-2 text-sm text-slate-400">
              <CalendarClock className="h-4 w-4" />
              Resposta rápida no horário comercial
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
