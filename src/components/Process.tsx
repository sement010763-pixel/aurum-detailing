import { PROCESS_STEPS, BRANDS } from '@/data/content';

export default function Process() {
  return (
    <section id="process" className="border-b border-white/10 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">Как мы работаем</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tightest text-white sm:text-4xl lg:text-5xl">
            Шесть шагов до зеркального результата
          </h2>
        </div>

        <div className="mt-14 border-t border-white/10">
          {PROCESS_STEPS.map((s) => (
            <div
              key={s.num}
              className="reveal group grid gap-3 border-b border-white/10 py-8 transition-colors duration-500 sm:grid-cols-[100px_1fr_2fr] sm:items-baseline sm:gap-8"
            >
              <span className="font-display text-2xl font-bold text-white/25 transition-colors duration-500 group-hover:text-white/70 sm:text-3xl">
                {s.num}
              </span>
              <h3 className="font-display text-lg font-bold text-white sm:text-xl">{s.title}</h3>
              <p className="text-sm leading-relaxed text-silver/75 sm:text-base">{s.text}</p>
            </div>
          ))}
        </div>

        <div className="reveal mt-20">
          <p className="eyebrow">Материалы и бренды, которым мы доверяем</p>
          <div className="mt-8 grid grid-cols-2 border border-white/10 sm:grid-cols-3 lg:grid-cols-6">
            {BRANDS.map((b, i) => (
              <div
                key={b.name}
                className={`flex flex-col items-center px-4 py-8 text-center transition-colors duration-300 hover:bg-white/5 ${
                  i > 0 ? 'border-l border-white/10' : ''
                } ${i > 1 ? 'max-sm:border-t max-sm:border-white/10' : ''} ${
                  i === 2 || i === 4 ? 'max-sm:border-l-0' : ''
                }`}
              >
                <span className="font-display text-base font-bold tracking-wide text-white">
                  {b.name}
                </span>
                <span className="mt-2 text-[11px] leading-snug text-silver/55">{b.note}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
