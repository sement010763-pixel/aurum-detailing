import { ArrowRight, ChevronDown } from 'lucide-react';
import { scrollToId } from '@/lib/utils';

const STATS = [
  { value: '8+', label: 'лет опыта' },
  { value: '1 400+', label: 'авто в портфолио' },
  { value: 'до 5 лет', label: 'гарантия' },
  { value: '24/7', label: 'охраняемый бокс' },
];

export default function Hero() {
  return (
    <>
      <section className="relative flex h-[100svh] min-h-[560px] flex-col overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/94272/sports-car-pkw-auto-vehicle-94272.jpeg?auto=compress&cs=tinysrgb&w=1920')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/20 to-carbon/25" />
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-carbon via-carbon/70 to-transparent" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-20 lg:px-8 lg:pb-24">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/55">
            Детейлинг-студия · Москва
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-white text-balance sm:text-5xl sm:tracking-[-0.025em] lg:text-[64px]">
            Зеркальный блеск и&nbsp;бронезащита для вашего автомобиля
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-silver/90 sm:text-base">
            Сертифицированные составы, гарантия до 5 лет, бережная работа с ЛКП.
          </p>

          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
            <button
              onClick={() => scrollToId('calculator')}
              className="rounded-[5px] bg-emerald px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-emerald-light hover:shadow-[0_8px_30px_-10px_rgba(21,122,84,0.7)]"
            >
              Рассчитать стоимость
            </button>
            <button
              onClick={() => scrollToId('contacts')}
              className="group inline-flex items-center gap-2 border-b border-white/35 pb-1 text-[13px] font-semibold uppercase tracking-[0.12em] text-white/80 transition-colors hover:border-white hover:text-white"
            >
              Записаться на осмотр
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </div>
        </div>

        <button
          onClick={() => scrollToId('stats')}
          className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/40 transition-colors hover:text-white"
          aria-label="Прокрутить вниз"
        >
          <ChevronDown size={18} />
        </button>
      </section>

      <section id="stats" className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`reveal px-2 py-10 sm:px-6 lg:py-16 ${
                  i % 2 === 1 ? 'border-l border-white/10' : ''
                } ${i > 1 ? 'border-t border-white/10 lg:border-t-0' : ''} ${
                  i > 0 ? 'lg:border-l lg:border-white/10' : ''
                }`}
              >
                <div className="font-display text-3xl font-semibold text-white lg:text-5xl">
                  {s.value}
                </div>
                <div className="eyebrow mt-2">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
