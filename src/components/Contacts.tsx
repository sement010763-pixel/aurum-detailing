import { useEffect, useState } from 'react';
import { X, CheckCircle2, MapPin, Clock, MessageCircle, Send as SendIcon, Phone } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { SERVICES_TABS } from '@/data/content';

const SERVICE_OPTIONS = SERVICES_TABS.flatMap((t) => t.items.map((i) => i.name));

type FormState = {
  name: string;
  contact: string;
  car: string;
  service: string;
  consent: boolean;
};

const EMPTY: FormState = { name: '', contact: '', car: '', service: SERVICE_OPTIONS[0], consent: false };

type Errors = Partial<Record<keyof FormState, string>>;

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (form.name.trim().length < 2) errors.name = 'Укажите имя';
  const c = form.contact.trim();
  const digits = c.replace(/\D/g, '');
  const isMessenger = /(@|t\.me|wa\.me|telegram|whatsapp)/i.test(c);
  if (!c) errors.contact = 'Оставьте телефон или ник в мессенджере';
  else if (!isMessenger && digits.length < 10) errors.contact = 'Похоже, телефон указан не полностью';
  if (form.car.trim().length < 2) errors.car = 'Укажите марку и модель';
  if (!form.consent) errors.consent = 'Нужно согласие на обработку данных';
  return errors;
}

export default function Contacts() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle');
  const [modal, setModal] = useState(false);

  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setModal(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setStatus('sending');
    const { error } = await supabase.from('booking_requests').insert({
      name: form.name.trim(),
      contact: form.contact.trim(),
      car_brand: form.car.trim(),
      service: form.service,
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('idle');
    setForm(EMPTY);
    setModal(true);
  };

  const inputCls = (hasError?: string) =>
    `w-full border bg-carbon px-4 py-3.5 text-white placeholder:text-silver/40 outline-none transition-colors focus:border-white ${
      hasError ? 'border-red-500/70' : 'border-white/20'
    }`;

  return (
    <section id="contacts" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <p className="eyebrow">
              Контакты и запись
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tightest text-white sm:text-4xl lg:text-5xl">
              Запишитесь на бесплатный осмотр
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-silver/80">
              Оставьте контакты — перезвоним в течение 15 минут в рабочее время, ответим на
              вопросы и подберём удобное время.
            </p>

            <div className="mt-10 space-y-5 text-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-steel">
                  <MapPin size={17} strokeWidth={1.5} />
                </div>
                <div>
                  <div className="font-semibold text-white">Адрес студии</div>
                  <div className="mt-0.5 text-silver/75">Москва, Волгоградский проспект, 43к3</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-steel">
                  <Clock size={17} strokeWidth={1.5} />
                </div>
                <div>
                  <div className="font-semibold text-white">Часы работы</div>
                  <div className="mt-0.5 text-silver/75">Ежедневно 9:00–21:00 · приём по записи</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-steel">
                  <Phone size={17} strokeWidth={1.5} />
                </div>
                <div>
                  <div className="font-semibold text-white">Телефон</div>
                  <a href="tel:+74950000000" className="mt-0.5 block text-silver/75 transition-colors hover:text-white">
                    +7 (495) 000-00-00
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="https://t.me/aurum_detailing"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 border border-white/20 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition-all hover:border-white hover:bg-white hover:text-carbon"
              >
                <SendIcon size={14} strokeWidth={1.5} />
                Telegram
              </a>
              <a
                href="https://wa.me/74950000000"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 border border-white/20 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition-all hover:border-white hover:bg-white hover:text-carbon"
              >
                <MessageCircle size={14} strokeWidth={1.5} />
                WhatsApp
              </a>
            </div>
          </div>

          <form onSubmit={submit} noValidate className="reveal border border-white/15 bg-carbon-card p-7 sm:p-9">
            <div className="space-y-5">
              <div>
                <label htmlFor="f-name" className="mb-2 block text-sm font-medium text-silver">
                  Имя *
                </label>
                <input
                  id="f-name"
                  value={form.name}
                  onChange={(e) => set('name', e.target.value)}
                  placeholder="Как к вам обращаться"
                  className={inputCls(errors.name)}
                />
                {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="f-contact" className="mb-2 block text-sm font-medium text-silver">
                  Телефон / WhatsApp / Telegram *
                </label>
                <input
                  id="f-contact"
                  value={form.contact}
                  onChange={(e) => set('contact', e.target.value)}
                  placeholder="+7 (___) ___-__-__ или @username"
                  className={inputCls(errors.contact)}
                />
                {errors.contact && <p className="mt-1.5 text-xs text-red-400">{errors.contact}</p>}
              </div>

              <div>
                <label htmlFor="f-car" className="mb-2 block text-sm font-medium text-silver">
                  Марка и модель авто *
                </label>
                <input
                  id="f-car"
                  value={form.car}
                  onChange={(e) => set('car', e.target.value)}
                  placeholder="Например, BMW X5"
                  className={inputCls(errors.car)}
                />
                {errors.car && <p className="mt-1.5 text-xs text-red-400">{errors.car}</p>}
              </div>

              <div>
                <label htmlFor="f-service" className="mb-2 block text-sm font-medium text-silver">
                  Интересующая услуга
                </label>
                <select
                  id="f-service"
                  value={form.service}
                  onChange={(e) => set('service', e.target.value)}
                  className={`${inputCls()} appearance-none`}
                >
                  {SERVICE_OPTIONS.map((s) => (
                    <option key={s} value={s} className="bg-carbon">
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-silver/70">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => set('consent', e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-white"
                />
                <span>
                  Согласен на обработку персональных данных и получение ответа в мессенджере или
                  по телефону.
                </span>
              </label>
              {errors.consent && <p className="-mt-3 text-xs text-red-400">{errors.consent}</p>}

              {status === 'error' && (
                <p className="border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full rounded-sm bg-white px-6 py-4 text-sm font-bold uppercase tracking-[0.12em] text-carbon transition-all duration-300 hover:bg-steel-light disabled:opacity-50"
              >
                {status === 'sending' ? 'Отправляем…' : 'Отправить заявку'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {modal && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-carbon/85 p-5 backdrop-blur-sm"
          onClick={() => setModal(false)}
        >
          <div
            className="relative w-full max-w-md border border-white/15 bg-carbon-card p-9 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModal(false)}
              className="absolute right-4 top-4 text-silver/50 transition-colors hover:text-white"
              aria-label="Закрыть"
            >
              <X size={20} />
            </button>
            <div className="mx-auto flex h-16 w-16 items-center justify-center border border-white/20 text-white">
              <CheckCircle2 size={28} strokeWidth={1.5} />
            </div>
            <h3 className="mt-6 font-display text-2xl font-bold text-white">
              Спасибо, мы свяжемся с вами
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-silver/75">
              Заявка получена. Менеджер перезвонит или напишет в мессенджер в течение 15 минут
              в рабочее время (9:00–21:00).
            </p>
            <button
              onClick={() => setModal(false)}
              className="mt-7 w-full rounded-sm bg-white px-6 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-carbon transition-all hover:bg-steel-light"
            >
              Понятно
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
