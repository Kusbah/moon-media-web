import { useState, useRef, useEffect, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Send, CheckCircle2, ChevronDown, Check, ArrowUpRight } from 'lucide-react'
import { InstagramIcon } from './Icons'
import { type Lang } from '../data/content'
import { useContent } from '../context/ContentContext'

interface ContactProps {
  lang: Lang
}

export function Contact({ lang }: ContactProps) {
  const { siteData } = useContent()
  const brand = siteData.brand
  const t = siteData.content[lang].contact
  const [name, setName] = useState('')
  const [serviceIndex, setServiceIndex] = useState(0)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [details, setDetails] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const selectedService = t.form.servicesList[serviceIndex] ?? t.form.servicesList[0]

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const message =
      lang === 'ar'
        ? `مرحباً شركة مون ميديا،\nالاسم: ${name || 'عميل جديد'}\nالخدمة: ${selectedService}\nالتفاصيل: ${details || 'أرغب بالتواصل لمعرفة التفاصيل.'}`
        : `Hello Moon Media,\nName: ${name || 'New Client'}\nService: ${selectedService}\nDetails: ${details || 'I would like to discuss a project.'}`

    window.open(
      `${brand.whatsappUrl}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    )
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="contact" className="py-14 sm:py-24 lg:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00] mb-2.5 sm:mb-3">
              {t.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-950 dark:text-white tracking-tight leading-tight mb-3 sm:mb-4">
              {t.title}
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-lg leading-relaxed mb-6 sm:mb-8">
              {t.subtitle}
            </p>

            <div className="space-y-4">
              <a
                href={brand.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 hover:border-[#FF6B00]/50 shadow-sm dark:shadow-none transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#FF6B00]/15 text-[#FF6B00] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">{t.locationLabel}</div>
                    <div className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-white">
                      {t.locationValue}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 dark:text-zinc-500 group-hover:text-[#FF6B00] transition-colors shrink-0" />
              </a>

              <a
                href={brand.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 hover:border-[#FF6B00]/50 shadow-sm dark:shadow-none transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FF6B00]/15 text-[#FF6B00] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">{t.whatsappLabel}</div>
                  <div className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-white" dir="ltr">
                    {brand.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={brand.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 hover:border-[#FF6B00]/50 shadow-sm dark:shadow-none transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FF6B00]/15 text-[#FF6B00] flex items-center justify-center shrink-0">
                  <InstagramIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">{t.instagramLabel}</div>
                  <div className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-white" dir="ltr">
                    {brand.handle}
                  </div>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl sm:rounded-3xl p-5 sm:p-9 bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-xl dark:shadow-2xl space-y-4 sm:space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                    {t.form.name}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.form.namePlaceholder}
                    className="w-full px-4 py-3.5 rounded-xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 focus:border-[#FF6B00] focus:outline-none text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 transition-colors"
                  />
                </div>

                <div ref={dropdownRef} className="relative">
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                    {t.form.service}
                  </label>
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((open) => !open)}
                    aria-haspopup="listbox"
                    aria-expanded={dropdownOpen}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-zinc-50 dark:bg-[#09090B] border text-sm text-zinc-900 dark:text-white select-none cursor-pointer transition-all ${
                      dropdownOpen
                        ? 'border-[#FF6B00] ring-2 ring-[#FF6B00]/20'
                        : 'border-zinc-200 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/25'
                    }`}
                  >
                    <span className="truncate">{selectedService}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-zinc-500 dark:text-zinc-400 shrink-0 transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180 text-[#FF6B00]' : ''
                      }`}
                    />
                  </button>

                  {dropdownOpen && (
                    <ul
                      role="listbox"
                      className="absolute z-30 mt-2 w-full rounded-2xl bg-white dark:bg-[#141418] border border-zinc-200 dark:border-white/15 p-1.5 shadow-2xl shadow-zinc-300/60 dark:shadow-black/70 backdrop-blur-xl"
                    >
                      {t.form.servicesList.map((item, idx) => {
                        const isSelected = idx === serviceIndex
                        return (
                          <li key={item} role="option" aria-selected={isSelected}>
                            <button
                              type="button"
                              onClick={() => {
                                setServiceIndex(idx)
                                setDropdownOpen(false)
                              }}
                              className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm text-start select-none cursor-pointer transition-colors ${
                                isSelected
                                  ? 'bg-[#FF6B00]/15 text-[#E05D00] dark:text-[#FF8A33] font-semibold'
                                  : 'text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/5 hover:text-zinc-950 dark:hover:text-white'
                              }`}
                            >
                              <span className="truncate">{item}</span>
                              {isSelected && (
                                <Check className="w-4 h-4 text-[#FF6B00] shrink-0" />
                              )}
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                  {t.form.details}
                </label>
                <textarea
                  rows={4}
                  required
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder={t.form.detailsPlaceholder}
                  className="w-full px-4 py-3.5 rounded-xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 focus:border-[#FF6B00] focus:outline-none text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 transition-colors resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.015, y: -1 }}
                whileTap={{ scale: 0.985 }}
                type="submit"
                className="btn-shimmer w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm sm:text-base font-bold text-white bg-[#FF6B00] hover:bg-[#FF8A33] transition-all shadow-lg shadow-[#FF6B00]/25 cursor-pointer"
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
              </motion.button>

              <p className="text-xs text-zinc-500 text-center">{t.form.note}</p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
