# Project memory

## Product intent & audience

- Landing site (Vite + React) for "Vinícius — Análise de Dados & Business Intelligence", a solo consultant serving pequenas e médias empresas (Brazilian, Portuguese-language content).
- Goal: convert visitors into WhatsApp leads; all CTAs open a pre-filled WhatsApp chat (phone stored in code as public `wa.me` deep links).
- Section structure: Hero banner → Sobre (Quem é Vinícius?) → Serviços → Diferenciais → Cases/Resultados → Contato → Rodapé.
- Serviços now 4 offerings: Análise de Dados / Dashboards e Relatórios, Consultoria e Projetos Sob Medida, and the newly added **Relatórios Personalizados** (Markdown-based reports, written communication, indicator presentation, deeper business detail). All IT-maintenance services remain removed.
- Copy referencing suporte técnico, manutenção, hardware, formatação, vírus was removed earlier; keep positioning data-focused.
- Cases kept "automação de processos" — considered part of consultoria/BI.

## Brand personality & voice

- Professional, trustworthy, consultative; client-provided Portuguese copy is authoritative — reuse verbatim where possible.
- Results-oriented ("Transformando Dados em Resultados"), approachable for small/medium business owners.

## Visual design & UX direction

- Dark modern theme with emerald/green accent (WhatsApp-evoking); growth-chart imagery as hero background.
- Sectioned landing page with card grids (3-col desktop → 1-col mobile), checkmark badges for diferenciais, icon+label tiles for cases.
- Interactions: scroll-triggered fade-in animations, card hover grow effect, fixed top nav.
- Responsive: fluid/responsive font sizes for overlay text (fixed-size captions broke layout on small screens previously).
- New Relatórios Personalizados card matches existing card pattern: lucide-react icon, description, benefit list.
- Placeholder visuals (portrait, dashboard/finance captions) may need replacement with real client assets.

## Decisions, constraints & rationale

- Tailwind + lucide-react only (per `.bolt/prompt`); modules imported via `@/` alias.
- Footer branding: "Vinícius Análise de Dados & Business Intelligence", © 2026.
- Keep component structure clean (a duplicate component file was once accidentally created and removed).
- Positioning fully on data/BI consulting — avoid reintroducing IT-support/maintenance content.

## Open questions & assumptions

- Hero/contact images: client referenced a growth-chart image ("semelhante ao cartão de visitas") — confirm if provided asset should replace placeholder.
- Service content came from an image the client shared; verify exact wording/icons match their intent.
- WhatsApp number assumed correct as provided.
- No backend/forms: contact is WhatsApp-only; confirm no email/contact form is wanted.
- No analytics/SEO meta configured yet — ask if desired.