import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ } from '@/data/content';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b border-white/10 py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <div className="reveal">
          <p className="eyebrow">Частые вопросы</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tightest text-white sm:text-4xl lg:text-5xl">
            Отвечаем честно
          </h2>
        </div>

        <div className="reveal mt-12 border-t border-white/10">
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="border-b border-white/10">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left"
                >
                  <span
                    className={`font-display text-base font-semibold transition-colors sm:text-lg ${
                      isOpen ? 'text-white' : 'text-silver/85 hover:text-white'
                    }`}
                  >
                    {item.q}
                  </span>
                  <Plus
                    size={18}
                    strokeWidth={1.5}
                    className={`shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-45 text-white' : 'text-silver/50'
                    }`}
                  />
                </button>
                <div
                  className="grid transition-all duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 text-sm leading-relaxed text-silver/75">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
