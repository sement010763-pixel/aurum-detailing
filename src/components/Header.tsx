import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { scrollToId } from '@/lib/utils';

const NAV_ITEMS = [
  { id: 'about', label: 'О студии' },
  { id: 'services', label: 'Услуги' },
  { id: 'calculator', label: 'Калькулятор' },
  { id: 'portfolio', label: 'Работы' },
  { id: 'process', label: 'Как мы работаем' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contacts', label: 'Контакты' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass border-b border-white/10 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-sm font-semibold uppercase tracking-[0.28em] text-white transition-opacity hover:opacity-70 sm:text-base"
        >
          Aurum<span className="text-steel/70">·</span>Detailing
        </button>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className="text-sm font-medium text-silver/80 transition-colors hover:text-white"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href="tel:+74950000000"
            className="rounded-sm border border-white/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all hover:border-white hover:bg-white hover:text-carbon"
          >
            +7 (495) 000-00-00
          </a>
        </div>

        <button
          className="text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Меню"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="glass mt-3 border-t border-white/10 lg:hidden">
          <nav className="flex flex-col gap-1 px-5 py-4">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className="rounded-lg px-3 py-3 text-left text-base text-silver transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </button>
            ))}
            <a
              href="tel:+74950000000"
              className="mt-2 flex items-center justify-center rounded-sm bg-white px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-carbon"
            >
              +7 (495) 000-00-00
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
