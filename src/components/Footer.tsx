import { scrollToId } from '@/lib/utils';

const LINKS = [
  { id: 'about', label: 'О студии' },
  { id: 'services', label: 'Услуги' },
  { id: 'calculator', label: 'Калькулятор' },
  { id: 'portfolio', label: 'Портфолио' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contacts', label: 'Контакты' },
];

export default function Footer() {
  return (
    <footer className="py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 text-center sm:flex-row lg:px-8">
        <div className="text-sm font-semibold uppercase tracking-[0.28em] text-white">
          Aurum<span className="text-steel/70">·</span>Detailing
        </div>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollToId(l.id)}
              className="text-sm text-silver/60 transition-colors hover:text-white"
            >
              {l.label}
            </button>
          ))}
        </nav>
        <div className="text-xs text-silver/45">
          © {new Date().getFullYear()} AURUM Detailing · Москва
        </div>
      </div>
    </footer>
  );
}
