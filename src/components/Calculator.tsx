import { useMemo, useState } from 'react';
import { Clock, Send, Info } from 'lucide-react';
import { CAR_CLASSES, CALC_SERVICES } from '@/data/content';
import { formatRub } from '@/lib/utils';

export default function Calculator() {
  const [carClass, setCarClass] = useState(CAR_CLASSES[0].id);
  const [selected, setSelected] = useState<string[]>(['wash', 'ceramic']);
  const [booking, setBooking] = useState(false);

  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));

  const cls = CAR_CLASSES.find((c) => c.id === carClass) ?? CAR_CLASSES[0];

  const { total, hours } = useMemo(() => {
    let price = 0;
    let h = 0;
    CALC_SERVICES.forEach((s) => {
      if (selected.includes(s.id)) {
        price += s.price;
        h += s.hours;
      }
    });
    price *= cls.multiplier;
    return { total: price, hours: h };
  }, [selected, cls]);

  const book = () => {
    setBooking(true);
    setTimeout(() => setBooking(false), 2500);
    const detail = CALC_SERVICES.filter((s) => selected.includes(s.id))
      .map((s) => s.label)
      .join(', ');
    window.sessionStorage.setItem(
      'aurum-calc-booking',
      JSON.stringify({ carClass: cls.label, services: detail, total })
    );
  };

  return (
    <section id="calculator" className="border-b border-white/10 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">Интерактивный калькулятор</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tightest text-white sm:text-4xl lg:text-5xl">
            Рассчитайте стоимость за 30 секунд
          </h2>
          <p className="mt-4 text-silver/75">
            Ориентировочная цена и время работ. Точная смета — после бесплатной диагностики.
          </p>
        </div>

        <div className="reveal mt-14 grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-16">
          <div className="space-y-12">
            <div>
              <h3 className="eyebrow mb-5">1 · Класс автомобиля</h3>
              <div className="grid grid-cols-2 border border-white/10 sm:grid-cols-4">
                {CAR_CLASSES.map((c, i) => (
                  <button
                    key={c.id}
                    onClick={() => setCarClass(c.id)}
                    className={`p-5 text-left transition-colors duration-300 ${
                      i > 0 ? 'border-l border-white/10' : ''
                    } ${i > 1 ? 'max-sm:border-t max-sm:border-white/10' : ''} ${
                      i === 2 ? 'max-sm:border-l-0' : ''
                    } ${
                      carClass === c.id
                        ? 'bg-white text-carbon'
                        : 'text-silver hover:bg-white/5'
                    }`}
                  >
                    <div className="font-display text-sm font-bold sm:text-base">{c.label}</div>
                    <div
                      className={`mt-1 text-[11px] leading-snug ${
                        carClass === c.id ? 'text-carbon/60' : 'text-silver/50'
                      }`}
                    >
                      {c.hint}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="eyebrow mb-5">2 · Услуги</h3>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {CALC_SERVICES.map((s) => {
                  const active = selected.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      onClick={() => toggle(s.id)}
                      className={`flex w-full items-center justify-between gap-3 py-4 text-left transition-colors duration-300 ${
                        active ? 'text-white' : 'text-silver/80 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-3.5">
                        <span
                          className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center border transition-colors ${
                            active ? 'border-white bg-white text-carbon' : 'border-white/30'
                          }`}
                        >
                          {active && (
                            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                              <path
                                d="M2 6.5L4.5 9L10 3"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                        </span>
                        <span className="text-sm font-medium">{s.label}</span>
                      </span>
                      <span className="shrink-0 text-sm tabular-nums text-silver/55">
                        от {formatRub(s.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24">
            <div className="border border-white/15 bg-carbon-card p-7">
              <h3 className="font-display text-lg font-bold text-white">Ваш расчёт</h3>
              <div className="eyebrow mt-2">
                {cls.label}
                {selected.length > 0 && ` · ${selected.length} услуг(и)`}
              </div>

              <div className="mt-6 border-t border-white/10 pt-6">
                <div className="eyebrow">Итого ориентировочно</div>
                <div className="mt-2 font-display text-4xl font-bold text-white">
                  {selected.length ? formatRub(total) : '—'}
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 text-sm text-silver/75">
                <Clock size={14} strokeWidth={1.5} className="text-steel" />
                Время работ: {selected.length ? `~${hours} ч` : '—'}
              </div>

              {selected.length > 0 && (
                <ul className="mt-5 space-y-1.5 text-xs text-silver/60">
                  {CALC_SERVICES.filter((s) => selected.includes(s.id)).map((s) => (
                    <li key={s.id} className="flex justify-between gap-2">
                      <span>{s.label}</span>
                      <span className="tabular-nums">{formatRub(s.price * cls.multiplier)}</span>
                    </li>
                  ))}
                </ul>
              )}

              <button
                onClick={book}
                disabled={!selected.length}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-sm bg-white px-6 py-4 text-sm font-bold uppercase tracking-[0.12em] text-carbon transition-all duration-300 hover:bg-steel-light disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={15} />
                {booking ? 'Заявка зафиксирована' : 'Забронировать этот расчёт'}
              </button>

              <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-silver/55">
                <Info size={13} strokeWidth={1.5} className="mt-0.5 shrink-0" />
                Расчёт предварительный. Заявка сохранится — при записи через форму ниже
                мы будем знать ваш выбор. Финальная цена — после осмотра.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
