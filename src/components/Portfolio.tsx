import { useState } from 'react';
import { Check } from 'lucide-react';
import { PORTFOLIO, PORTFOLIO_CATEGORIES } from '@/data/content';

function BeforeAfter({ before, after, alt }: { before: string; after: string; alt: string }) {
  const [pos, setPos] = useState(50);
  const [mode, setMode] = useState<'slider' | 'before' | 'after'>('slider');

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden">
        {mode === 'slider' ? (
          <>
            <img
              src={before}
              alt={`${alt} — до`}
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${pos}%` }}>
              <img
                src={after}
                alt={`${alt} — после`}
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div
              className="pointer-events-none absolute inset-y-0 w-px bg-white/90"
              style={{ left: `${pos}%` }}
            />
            <span className="pointer-events-none absolute bottom-3 right-3 bg-carbon/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/90 backdrop-blur-sm">
              До
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label="Сравнение до и после"
              className="absolute inset-x-0 bottom-0 mx-auto h-6 w-full cursor-ew-resize appearance-none bg-transparent [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-none [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-carbon [&::-webkit-slider-runnable-track]:bg-transparent"
            />
          </>
        ) : (
          <img
            src={mode === 'before' ? before : after}
            alt={`${alt} — ${mode === 'before' ? 'до' : 'после'}`}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        )}
      </div>

      <div className="mt-0 flex border border-white/10">
        {(
          [
            ['before', 'До'],
            ['slider', 'Сравнение'],
            ['after', 'После'],
          ] as const
        ).map(([key, label], i) => (
          <button
            key={key}
            onClick={() => setMode(key)}
            className={`flex-1 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors ${
              i > 0 ? 'border-l border-white/10' : ''
            } ${
              mode === key ? 'bg-white text-carbon' : 'text-silver/60 hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState('Все');
  const items = PORTFOLIO.filter((p) => filter === 'Все' || p.category === filter);

  return (
    <section id="portfolio" className="border-b border-white/10 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="reveal flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="eyebrow">Портфолио</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tightest text-white sm:text-4xl lg:text-5xl">
              До и после наших рук
            </h2>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {PORTFOLIO_CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors ${
                  filter === c
                    ? 'border-b border-white pb-0.5 text-white'
                    : 'text-silver/50 hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-8">
          {items.map((p) => (
            <article key={p.id} className="reveal group">
              <BeforeAfter before={p.before} after={p.after} alt={p.car} />
              <div className="pt-5">
                <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-4">
                  <h3 className="font-display text-xl font-bold text-white">{p.car}</h3>
                  <span className="eyebrow shrink-0">{p.category}</span>
                </div>
                <ul className="mt-4 space-y-1.5">
                  {p.works.map((w) => (
                    <li key={w} className="flex items-center gap-2 text-sm text-silver/75">
                      <Check size={13} strokeWidth={1.5} className="shrink-0 text-steel" />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {items.length === 0 && (
          <p className="mt-12 text-center text-silver/60">В этой категории пока нет работ.</p>
        )}
      </div>
    </section>
  );
}
