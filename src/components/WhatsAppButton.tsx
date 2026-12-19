import { MessageCircle } from 'lucide-react';

export const WHATSAPP_URL =
  'https://wa.me/5511983258007?text=' +
  encodeURIComponent('Olá Vinícius! Vi seu site e gostaria de solicitar um orçamento.');

export function WhatsAppButton({ label = 'Falar no WhatsApp', className = '' }: { label?: string; className?: string }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-3 rounded-full bg-emerald-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-400 hover:shadow-emerald-400/40 ${className}`}
    >
      <MessageCircle className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
      {label}
    </a>
  );
}
