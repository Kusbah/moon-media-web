import { useState, type FormEvent } from 'react'
import { MapPin, Phone, Send, CheckCircle2 } from 'lucide-react'
import { InstagramIcon } from './Icons'
import { BRAND, CONTENT, type Lang } from '../data/content'

interface ContactProps {
  lang: Lang
}

export function Contact({ lang }: ContactProps) {
  const t = CONTENT[lang].contact
  const [name, setName] = useState('')
  const [service, setService] = useState<string>(t.form.servicesList[0])
  const [details, setDetails] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const message =
      lang === 'ar'
        ? `مرحباً شركة مون ميديا،\nالاسم: ${name || 'عميل جديد'}\nالخدمة: ${service}\nالتفاصيل: ${details || 'أرغب بالتواصل لمعرفة التفاصيل.'}`
        : `Hello Moon Media,\nName: ${name || 'New Client'}\nService: ${service}\nDetails: ${details || 'I would like to discuss a project.'}`

    window.open(
      `${BRAND.whatsappUrl}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    )
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="contact" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00] mb-3">
              {t.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
              {t.title}
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg leading-relaxed mb-8">
              {t.subtitle}
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#111114] border border-white/10">
                <div className="w-11 h-11 rounded-xl bg-[#FF6B00]/15 text-[#FF6B00] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-zinc-400">{t.locationLabel}</div>
                  <div className="text-sm sm:text-base font-semibold text-white">
                    {t.locationValue}
                  </div>
                </div>
              </div>

              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#111114] border border-white/10 hover:border-[#FF6B00]/50 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FF6B00]/15 text-[#FF6B00] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-zinc-400">{t.whatsappLabel}</div>
                  <div className="text-sm sm:text-base font-semibold text-white" dir="ltr">
                    {BRAND.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#111114] border border-white/10 hover:border-[#FF6B00]/50 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FF6B00]/15 text-[#FF6B00] flex items-center justify-center shrink-0">
                  <InstagramIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-zinc-400">{t.instagramLabel}</div>
                  <div className="text-sm sm:text-base font-semibold text-white" dir="ltr">
                    {BRAND.handle}
                  </div>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl p-7 sm:p-9 bg-[#111114] border border-white/10 shadow-2xl space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-2">
                    {t.form.name}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.form.namePlaceholder}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-[#FF6B00] focus:outline-none text-sm text-white placeholder:text-zinc-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-2">
                    {t.form.service}
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-[#FF6B00] focus:outline-none text-sm text-white transition-colors"
                  >
                    {t.form.servicesList.map((s) => (
                      <option key={s} value={s} className="bg-[#111114]">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-2">
                  {t.form.details}
                </label>
                <textarea
                  rows={4}
                  required
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder={t.form.detailsPlaceholder}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-[#FF6B00] focus:outline-none text-sm text-white placeholder:text-zinc-500 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm sm:text-base font-bold text-white bg-[#FF6B00] hover:bg-[#FF8A33] transition-all shadow-lg shadow-[#FF6B00]/25 cursor-pointer"
              >
                {submitted ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>{lang === 'ar' ? 'تم فتح واتساب!' : 'WhatsApp Opened!'}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>{t.form.submit}</span>
                  </>
                )}
              </button>

              <p className="text-xs text-zinc-500 text-center">{t.form.note}</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
