import {
  BarChart3,
  PiggyBank,
  Package,
  Users,
  DollarSign,
  Cog,
} from 'lucide-react';
import { Reveal } from './Reveal';

const cases = [
  { icon: BarChart3, title: 'Dashboard Comercial', description: 'Visão completa do funil de vendas e desempenho da equipe comercial em tempo real.' },
  { icon: PiggyBank, title: 'Controle Financeiro', description: 'Acompanhamento de receitas, despesas e fluxo de caixa com alertas automáticos.' },
  { icon: Package, title: 'Gestão de Estoque', description: 'Controle de entrada e saída, rupturas e giro de produtos para reduzir perdas.' },
  { icon: Users, title: 'Indicadores de RH', description: 'Monitoramento de turnover, headcount e produtividade das equipes.' },
  { icon: DollarSign, title: 'Análise de Vendas', description: 'Identificação de tendências, produtos campeões e oportunidades de crescimento.' },
  { icon: Cog, title: 'Automação de Processos', description: 'Rotinas repetitivas automatizadas para ganhar tempo e evitar erros manuais.' },
];

export function Cases() {
  return (
    <section id="cases" className="relative bg-slate-900/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-emerald-400">Cases e Resultados</span>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Como posso ajudar sua empresa
            </h2>
            <p className="mt-4 text-slate-400">Exemplos de soluções que já transformam negócios.</p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 100}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/40">
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-emerald-500/10 blur-2xl transition-all duration-300 group-hover:bg-emerald-500/20" />
                <c.icon className="h-8 w-8 text-emerald-400" />
                <h3 className="mt-4 font-semibold text-white">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{c.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
