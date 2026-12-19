import { useState } from 'react';
import { Clock, ShieldCheck, Check, ArrowRight } from 'lucide-react';
import { SERVICES_TABS } from '@/data/content';
import { formatRub, scrollToId } from '@/lib/utils';

export default function Services() {
  const [active, setActive] = useState(SERVICES_TABS[0].id);
  const tab = SERVICES_TABS.find((t) => t.id === active) ?? SERVICES_TABS[0];

  return (
    <section id="services" className="border-b border-white/10 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">Полный каталог услуг</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tightest text-white sm:text-4xl lg:text-5xl">
            Всё для безупречного состояния автомобиля
          </h2>
        </div>

        <div className="reveal mt-10 flex flex-wrap gap-x-6 gap-y-3 border-y border-white/10 py-4">
          {SERVICES_TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`text-xs font-semibold uppercase tracking-[0.15em] transition-colors duration-300 ${
                active === t.id ? 'text-white' : 'text-silver/50 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div key={tab.id} className="mt-0 divide-y divide-white/10">
          {tab.items.map((s, i) => (
            <article
              key={s.name}
              style={{ transitionDelay: `${i * 80}ms` }}
              className="reveal group grid gap-6 py-10 transition-colors duration-500 md:grid-cols-[1.2fr_1fr] md:gap-12 lg:py-12"
            >
              <div>
                <h3 className="font-display text-2xl font-bold text-white">{s.name}</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-silver/75">
                  {s.description}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {s.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5 text-sm text-silver/85">
                      <Check size={15} strokeWidth={1.5} className="mt-0.5 shrink-0 text-steel" />
                      {inc}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col items-start justify-between gap-6 md:items-end md:text-right">
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-silver/60 md:justify-end">
                  <span className="flex items-center gap-1.5">
                    <Clock size={13} strokeWidth={1.5} className="text-steel" />
                    {s.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck size={13} strokeWidth={1.5} className="text-steel" />
                    Гарантия: {s.warranty}
                  </span>
                </div>

                <div className="w-full max-w-xs md:text-right">
                  <div className="flex items-baseline justify-between gap-4 border-t border-white/10 pt-5 md:flex-col md:items-end md:gap-1">
                    <span className="eyebrow">Стоимость от</span>
                    <span className="font-display text-3xl font-bold text-white">
                      {formatRub(s.price)}
                    </span>
                  </div>
                  <button
                    onClick={() => scrollToId('calculator')}
                    className="mt-4 flex items-center gap-2 border border-white/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-carbon"
                  >
                    Рассчитать
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
