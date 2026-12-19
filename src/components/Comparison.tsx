import { Check, Minus } from 'lucide-react';
import { COMPARISON_ROWS } from '@/data/content';

type Column = { key: 'wax' | 'glass' | 'ceramic' | 'ppf'; title: string; note: string; highlight?: boolean };

const COLUMNS: Column[] = [
  { key: 'wax', title: 'Воск', note: 'базовый уход' },
  { key: 'glass', title: 'Жидкое стекло', note: 'средний уровень' },
  { key: 'ceramic', title: 'Керамика 9H', note: 'наш выбор', highlight: true },
  { key: 'ppf', title: 'Плёнка PPF', note: 'максимум защиты' },
];

function cellValue(value: string) {
  const v = value.toLowerCase();
  if (v === 'нет') return <Minus size={15} strokeWidth={1.5} className="text-silver/35" />;
  if (v === 'полная') return <Check size={15} strokeWidth={1.5} className="text-white" />;
  return value;
}

export default function Comparison() {
  return (
    <section className="border-b border-white/10 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">Сравнение защитных покрытий</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tightest text-white sm:text-4xl lg:text-5xl">
            Что выбрать для вашего авто
          </h2>
        </div>

        <div className="reveal mt-12 overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-y border-white/15">
                <th className="px-4 py-5 font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
                  Критерий
                </th>
                {COLUMNS.map((c) => (
                  <th
                    key={c.key}
                    className={`px-4 py-5 font-display text-base font-bold ${
                      c.highlight ? 'text-white' : 'text-silver'
                    }`}
                  >
                    {c.title}
                    <span className="mt-0.5 block font-body text-[11px] font-normal uppercase tracking-[0.15em] text-white/40">
                      {c.note}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.criterion}
                  className="border-b border-white/10 transition-colors hover:bg-white/[0.03]"
                >
                  <td className="px-4 py-4 font-medium text-silver/80">{row.criterion}</td>
                  {COLUMNS.map((c) => (
                    <td
                      key={c.key}
                      className={`px-4 py-4 ${c.highlight ? 'font-medium text-white' : 'text-silver/85'}`}
                    >
                      <span className="flex items-center gap-2">{cellValue(row[c.key])}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="reveal mt-6 max-w-2xl text-sm leading-relaxed text-silver/60">
          Идеальная связка для нового автомобиля — PPF на зоны риска плюс керамика поверх
          открытых панелей. Подробно расскажем на бесплатной диагностике.
        </p>
      </div>
    </section>
  );
}
