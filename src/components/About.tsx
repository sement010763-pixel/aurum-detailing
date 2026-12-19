import { CheckCircle2, Lightbulb, Thermometer, ShieldCheck } from 'lucide-react';
import { ABOUT_IMAGE } from '@/data/content';

const FEATURES = [
  {
    icon: Lightbulb,
    title: 'Инспекционные лампы 6000K',
    text: 'Каждая панель просматривается под лампами — ни одна голограмма или пылинка не покидает студию.',
  },
  {
    icon: Thermometer,
    title: 'Камера с климат-контролем',
    text: 'Керамика полимеризуется при стабильной температуре и влажности — так покрытие живёт весь заявленный срок.',
  },
  {
    icon: ShieldCheck,
    title: 'Сертифицированные мастера',
    text: 'Обучение и сертификация Koch-Chemie, Gyeon и XPEL. Работаем по регламентам производителей материалов.',
  },
];

export default function About() {
  return (
    <section id="about" className="border-b border-white/10 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="reveal relative">
            <div className="overflow-hidden">
              <img
                src={ABOUT_IMAGE}
                alt="Мастер детейлинг-студии за работой"
                className="aspect-[4/3] w-full object-cover grayscale-[30%] transition-all duration-700 hover:grayscale-0"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 right-4 hidden border border-white/10 bg-carbon px-6 py-5 sm:block lg:-right-8">
              <div className="font-display text-3xl font-bold text-white">1 400+</div>
              <div className="eyebrow mt-1">автомобилей с 2017 года</div>
            </div>
          </div>

          <div className="reveal">
            <p className="eyebrow">О студии и философия</p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tightest text-white text-balance sm:text-4xl lg:text-5xl">
              Мы работаем так, будто автомобиль наш собственный
            </h2>
            <div className="mt-6 space-y-4 leading-relaxed text-silver/85">
              <p>
                AURUM — студия полного цикла в Москве: от детейлинг-мойки до полной оклейки
                полиуретаном. Мы сознательно берём не больше трёх автомобилей одновременно:
                каждый получает столько времени, сколько требует идеальный результат.
              </p>
              <p>
                Работаем при освещении инспекционных ламп 6000K — в таком свете видно всё.
                Керамику наносим в закрытой камере с климат-контролем, где стабильные
                температура и влажность дают покрытию полимеризоваться так, как задумал
                производитель. Никаких «уличных» работ и компромиссов.
              </p>
              <p>
                Все мастера сертифицированы производителями материалов, а каждый этап
                фиксируется фото — вы видите, что происходит с автомобилем, не приезжая в студию.
              </p>
            </div>

            <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {FEATURES.map((f) => (
                <div key={f.title} className="flex gap-4 py-5 first:pt-0 last:pb-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-steel">
                    <f.icon size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="font-semibold text-white">{f.title}</div>
                    <p className="mt-1 text-sm leading-relaxed text-silver/75">{f.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-2 text-sm text-silver/60">
              <CheckCircle2 size={16} strokeWidth={1.5} className="text-steel" />
              Бесплатная диагностика толщиномером перед любыми работами
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
