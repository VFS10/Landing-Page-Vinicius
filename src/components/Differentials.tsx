import { Reveal } from './Reveal';

const differentials = [
  'Qualidade e Compromisso',
  'Atendimento Personalizado',
  'Soluções Inovadoras',
  'Foco em Resultados',
  'Suporte Especializado',
  'Projetos Sob Medida',
];

export function Differentials() {
  return (
    <section id="diferenciais" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-emerald-400">Diferenciais</span>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Por que escolher meus serviços?
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {differentials.map((item, i) => (
            <Reveal key={item} delay={(i % 3) * 80}>
              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-slate-900 to-slate-900/40 px-6 py-5 transition-all duration-300 hover:border-emerald-400/40 hover:from-emerald-500/10">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500/15 ring-1 ring-emerald-400/30">
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-emerald-400">
                    <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <p className="font-semibold text-white">{item}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
