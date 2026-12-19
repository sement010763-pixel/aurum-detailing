import { Star } from 'lucide-react';
import { REVIEWS } from '@/data/content';

export default function Reviews() {
  return (
    <section className="border-b border-white/10 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">Отзывы клиентов</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tightest text-white sm:text-4xl lg:text-5xl">
            Нам доверяют самое ценное
          </h2>
        </div>

        <div className="mt-12 grid gap-px border border-white/10 bg-white/10 md:grid-cols-2 xl:grid-cols-4">
          {REVIEWS.map((r, i) => (
            <figure
              key={r.name}
              style={{ transitionDelay: `${i * 70}ms` }}
              className="reveal flex flex-col bg-carbon p-7 transition-colors duration-500 hover:bg-carbon-soft"
            >
              <div className="flex gap-1 text-white">
                {Array.from({ length: r.rating }).map((_, s) => (
                  <Star key={s} size={13} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-silver/85">
                «{r.text}»
              </blockquote>
              <figcaption className="mt-6 border-t border-white/10 pt-4">
                <div className="font-semibold text-white">{r.name}</div>
                <div className="eyebrow mt-1">{r.car}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
