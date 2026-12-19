import { Target, Sparkles } from 'lucide-react';
import { Reveal } from './Reveal';

const highlights = [
  'Insights estratégicos a partir de informações',
  'Automação de processos repetitivos',
  'Soluções sob medida para cada empresa',
];

export function About() {
  return (
    <section id="sobre" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/10 blur-2xl" />
              <img
                src="https://images.pexels.com/photos/577210/pexels-photo-577210.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Análise de dados em dashboards"
                className="relative rounded-3xl border border-white/10 object-cover shadow-2xl"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -right-4 rounded-2xl border border-white/10 bg-slate-900/90 px-6 py-4 shadow-xl backdrop-blur sm:right-8">
                <p className="text-sm text-slate-400">Foco em</p>
                <p className="font-semibold text-emerald-400">Resultados reais</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <span className="text-sm font-semibold uppercase tracking-widest text-emerald-400">Sobre</span>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Quem é Vinícius?</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              Profissional especializado em <strong className="text-white">Análise de Dados</strong>,{' '}
              <strong className="text-white">Business Intelligence</strong> e soluções de tecnologia
              voltadas para pequenas e médias empresas.
            </p>
            <p className="mt-4 leading-relaxed text-slate-400">
              Meu objetivo é transformar informações em insights estratégicos, automatizar processos
              e criar soluções sob medida para otimizar resultados e aumentar a eficiência
              operacional.
            </p>

            <ul className="mt-8 space-y-4">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500/15">
                    {item.includes('Insights') ? (
                      <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Target className="h-3.5 w-3.5 text-emerald-400" />
                    )}
                  </span>
                  <span className="text-slate-300">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
