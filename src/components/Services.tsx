import { BarChart3, FileText, LineChart, Handshake, Check } from 'lucide-react';
import { Reveal } from './Reveal';

const services = [
  {
    icon: BarChart3,
    title: 'Análise de Dados',
    description:
      'Transformação de dados brutos em informações estratégicas para apoiar a tomada de decisões.',
    items: ['Identificação de oportunidades', 'Análise de desempenho', 'Indicadores de negócio'],
  },
  {
    icon: LineChart,
    title: 'Dashboards e Relatórios Personalizados',
    description: 'Criação de painéis intuitivos e interativos com atualização automatizada.',
    items: ['Power BI', 'Excel Avançado', 'Google Data Studio', 'SQL'],
  },
  {
    icon: FileText,
    title: 'Relatórios Personalizados',
    description:
      'Relatórios construídos em Markdown com indicadores e descrições detalhadas para transformar dados em comunicação clara.',
    items: ['Comunicação escrita', 'Apresentação de indicadores', 'Maior detalhamento de negócio'],
  },
  {
    icon: Handshake,
    title: 'Consultoria e Projetos Sob Medida',
    description: 'Soluções personalizadas de acordo com as necessidades da sua empresa.',
    items: ['BI Corporativo', 'Automação de Processos', 'Governança de Dados', 'Estruturação de Indicadores'],
  },
];

export function Services() {
  return (
    <section id="servicos" className="relative bg-slate-900/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-emerald-400">Serviços</span>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              O que eu posso fazer pela sua empresa
            </h2>
            <p className="mt-4 text-slate-400">
              Da coleta de dados à estratégia: soluções completas de ponta a ponta.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 100}>
              <div className="group flex h-full flex-col rounded-2xl border border-white/10 bg-slate-900/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:shadow-xl hover:shadow-emerald-500/5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/10 ring-1 ring-emerald-400/20">
                  <service.icon className="h-6 w-6 text-emerald-400" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{service.description}</p>
                <ul className="mt-4 space-y-2 pt-2 border-t border-white/5">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-slate-300">
                      <Check className="h-3.5 w-3.5 flex-shrink-0 text-emerald-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
