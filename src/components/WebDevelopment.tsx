import { useState, useEffect, type CSSProperties } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Globe,
  ShoppingBag,
  Rocket,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
  Code2,
  Smartphone,
  Zap,
  MessageCircle,
  ExternalLink,
  Eye,
  Lock,
  Pause,
  Play,
} from 'lucide-react'
import { type Lang } from '../data/content'
import { WEBSITE_SAMPLES } from '../data/websiteSamples'
import { useContent } from '../context/ContentContext'

interface WebDevelopmentProps {
  lang: Lang
  onOpenShowcase?: (siteId?: string) => void
}

const PACKAGE_ICONS = {
  'business-site': Globe,
  'ecommerce-store': ShoppingBag,
  'landing-booking': Rocket,
} as const

const HIGHLIGHT_ICONS = [Smartphone, Globe, Zap, MessageCircle]

export function WebDevelopment({ lang, onOpenShowcase }: WebDevelopmentProps) {
  const { siteData } = useContent()
  const brand = siteData.brand
  const t = siteData.content[lang].websites
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused || WEBSITE_SAMPLES.length <= 1) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WEBSITE_SAMPLES.length)
    }, 9000)
    return () => window.clearInterval(timer)
  }, [isPaused])

  if (!t) return null

  const activeSite = WEBSITE_SAMPLES[activeIndex] ?? WEBSITE_SAMPLES[0]

  const buildWhatsAppUrl = (packageTitle?: string) => {
    const msg = packageTitle
      ? lang === 'ar'
        ? `مرحباً شركة مون ميديا، أرغب ببناء موقع إلكتروني (${packageTitle}) وأود معرفة التفاصيل والأسعار.`
        : `Hi Moon Media, I'm interested in building a website (${packageTitle}) and would like to discuss details and pricing.`
      : lang === 'ar'
        ? 'مرحباً شركة مون ميديا، أرغب ببدء مشروع بناء موقع إلكتروني لعلامتي التجارية.'
        : 'Hi Moon Media, I would like to start a website project for my brand.'
    const sep = brand.whatsappUrl.includes('?') ? '&' : '?'
    return `${brand.whatsappUrl}${sep}text=${encodeURIComponent(msg)}`
  }

  return (
    <section
      id="websites"
      className="py-14 sm:py-24 lg:py-32 relative overflow-hidden border-t border-zinc-200/80 dark:border-white/5 transition-colors duration-300"
    >
      <div className="pointer-events-none absolute -top-24 start-1/3 w-[520px] h-[520px] orange-glow opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8 mb-8 sm:mb-12">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00] mb-2.5 sm:mb-3">
              <Code2 className="w-3.5 h-3.5" />
              <span>{t.eyebrow}</span>
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-950 dark:text-white tracking-tight leading-tight mb-3 sm:mb-4">
              {t.title}
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-lg leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto shrink-0">
            {onOpenShowcase && (
              <motion.button
                type="button"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpenShowcase()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-zinc-900 dark:text-white bg-white dark:bg-white/5 hover:border-[#FF6B00] border border-zinc-200 dark:border-white/15 transition-all shadow-sm dark:shadow-none cursor-pointer"
              >
                <Eye className="w-4 h-4 text-[#FF6B00]" />
                <span>{lang === 'ar' ? 'تصفح معرض المواقع' : 'Explore Live Samples'}</span>
                <ArrowUpRight className="w-4 h-4 text-[#FF6B00]" />
              </motion.button>
            )}

            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="btn-shimmer inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-white bg-[#FF6B00] hover:bg-[#FF8A33] transition-all shadow-lg shadow-[#FF6B00]/25 hover:shadow-[#FF6B00]/40"
            >
              <span>{t.customCta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>
          </div>
        </div>

        {/* Live Moving Website Samples Showcase Stage */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative mb-14 rounded-[28px] p-5 sm:p-8 bg-gradient-to-br from-white via-zinc-50/90 to-orange-50/40 dark:from-[#111115] dark:via-[#0D0D10] dark:to-[#130E0A] border border-zinc-200/90 dark:border-white/10 shadow-xl shadow-zinc-200/60 dark:shadow-black/50 overflow-hidden"
        >
          {/* Ambient glow inside showcase card */}
          <div className="pointer-events-none absolute -top-28 -end-28 w-80 h-80 rounded-full bg-[#FF6B00]/10 dark:bg-[#FF6B00]/15 blur-3xl" />

          {/* Showcase Header */}
          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-7">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold tracking-wide mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>
                  {lang === 'ar' ? 'نماذج حيّة ومتحركة من أعمالنا' : 'Live Interactive Showcase'}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
                {lang === 'ar'
                  ? 'متاجر ومواقع إلكترونية حقيقية تعمل الآن'
                  : 'Real E-Commerce Stores & Websites Running Live'}
              </h3>
            </div>

            <div className="flex items-center gap-2.5 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setIsPaused((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-zinc-600 dark:text-zinc-300 bg-white dark:bg-white/5 hover:bg-zinc-100 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 transition-colors cursor-pointer"
                title={isPaused ? (lang === 'ar' ? 'تشغيل التمرير' : 'Resume motion') : (lang === 'ar' ? 'إيقاف مؤقت' : 'Pause motion')}
              >
                {isPaused ? <Play className="w-3.5 h-3.5 text-[#FF6B00]" /> : <Pause className="w-3.5 h-3.5 text-[#FF6B00]" />}
                <span>
                  {isPaused
                    ? lang === 'ar'
                      ? 'تشغيل'
                      : 'Play'
                    : lang === 'ar'
                      ? 'إيقاف مؤقت'
                      : 'Pause'}
                </span>
              </button>

              {onOpenShowcase && (
                <button
                  type="button"
                  onClick={() => onOpenShowcase()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-white bg-[#FF6B00] hover:bg-[#FF8A33] shadow-md shadow-[#FF6B00]/25 transition-all cursor-pointer"
                >
                  <span>{lang === 'ar' ? 'عرض المعرض الكامل' : 'Full Showcase'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Main 12-Column Interactive Stage */}
          <div className="relative grid lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            {/* Featured Large Browser Mockup (8 cols) */}
            <div className="lg:col-span-8 flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-[#0B0B0E] border border-zinc-200/90 dark:border-white/15 shadow-2xl shadow-zinc-300/60 dark:shadow-black/70">
              {/* macOS Browser Chrome */}
              <div
                dir="ltr"
                className="px-4 py-3 bg-zinc-100/95 dark:bg-[#16161B] border-b border-zinc-200 dark:border-white/10 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="w-3 h-3 rounded-full bg-rose-400 shadow-inner" />
                  <span className="w-3 h-3 rounded-full bg-amber-400 shadow-inner" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400 shadow-inner" />
                </div>

                <div className="flex-1 max-w-md mx-auto px-3 py-1 rounded-lg bg-white dark:bg-[#0D0D11] border border-zinc-200/90 dark:border-white/10 flex items-center justify-center gap-1.5 text-[11px] font-mono text-zinc-600 dark:text-zinc-300 truncate shadow-2xs">
                  <Lock className="w-3 h-3 text-emerald-500 shrink-0" />
                  <span className="truncate">https://{activeSite.displayUrl}</span>
                </div>

                <a
                  href={activeSite.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-zinc-600 dark:text-zinc-300 hover:text-[#FF6B00] hover:bg-zinc-200/70 dark:hover:bg-white/10 transition-colors shrink-0"
                  title={activeSite.url}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Crisp Full-Width Auto-Scrolling Stage Viewport */}
              <div
                onClick={() => onOpenShowcase?.(activeSite.id)}
                className="group relative aspect-[16/10] w-full overflow-hidden bg-zinc-950 website-stage-viewport cursor-pointer"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSite.id}
                    initial={{ opacity: 0, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="w-full h-full relative"
                  >
                    <img
                      src={activeSite.previewImage}
                      alt={activeSite.title[lang]}
                      style={
                        {
                          '--scroll-duration': `${activeSite.scrollDurationSec}s`,
                          animationPlayState: isPaused ? 'paused' : 'running',
                        } as CSSProperties
                      }
                      className="w-full h-auto block animate-website-stage-scroll pause-on-hover select-none"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Subtle bottom gradient + floating glass controls */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />

                <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-3">
                  <div className="pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[11px] font-bold text-white mb-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00]" />
                      {activeSite.badge[lang]}
                    </span>
                    <h4 className="text-sm sm:text-base font-extrabold text-white drop-shadow">
                      {activeSite.title[lang]}
                    </h4>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        onOpenShowcase?.(activeSite.id)
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FF6B00] hover:bg-[#FF8A33] text-white text-xs font-bold shadow-lg shadow-black/30 transition-all cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{lang === 'ar' ? 'معاينة تفاعلية' : 'Live Preview'}</span>
                    </button>
                    <a
                      href={activeSite.url}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-black/55 hover:bg-black/75 backdrop-blur-md border border-white/20 text-white text-xs font-semibold transition-all"
                    >
                      <span>{lang === 'ar' ? 'زيارة الموقع' : 'Visit'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Side Project Selector Cards (4 cols) */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {WEBSITE_SAMPLES.map((site, idx) => {
                  const isActive = idx === activeIndex
                  return (
                    <button
                      key={site.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`group relative w-full text-start rounded-2xl p-3 flex items-center gap-3.5 transition-all duration-300 cursor-pointer border ${
                        isActive
                          ? 'bg-white dark:bg-[#17171D] border-[#FF6B00] shadow-lg shadow-[#FF6B00]/10 ring-1 ring-[#FF6B00]/30'
                          : 'bg-white/70 dark:bg-white/[0.03] border-zinc-200/80 dark:border-white/10 hover:bg-white dark:hover:bg-white/[0.07] hover:border-zinc-300 dark:hover:border-white/20'
                      }`}
                    >
                      {/* Clean Static Hero Thumbnail */}
                      <div className="relative w-20 h-14 rounded-xl overflow-hidden shrink-0 border border-zinc-200 dark:border-white/10 bg-zinc-900">
                        <img
                          src={site.previewImage}
                          alt={site.client[lang]}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                        {isActive && (
                          <span className="absolute top-1.5 end-1.5 w-2 h-2 rounded-full bg-[#FF6B00] ring-2 ring-white dark:ring-[#17171D]" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-sm font-bold truncate transition-colors ${
                              isActive
                                ? 'text-[#FF6B00]'
                                : 'text-zinc-900 dark:text-white group-hover:text-[#FF6B00]'
                            }`}
                          >
                            {site.client[lang]}
                          </span>
                          <span className="text-[10px] font-mono text-zinc-400 shrink-0">
                            0{idx + 1}
                          </span>
                        </div>
                        <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                          {site.badge[lang]}
                        </div>
                        <div
                          dir="ltr"
                          className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500 truncate mt-1"
                        >
                          {site.displayUrl}
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Active Project Feature Pills */}
              <div className="rounded-2xl p-4 bg-white/80 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/10">
                <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed line-clamp-2 mb-3">
                  {activeSite.description[lang]}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeSite.features[lang].slice(0, 3).map((feat) => (
                    <span
                      key={feat}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-zinc-100 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-white/10"
                    >
                      <CheckCircle2 className="w-3 h-3 text-[#FF6B00] shrink-0" />
                      <span>{feat}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Highlights strip */}
        {t.highlights && t.highlights.length > 0 && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-12">
            {t.highlights.map((label, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length]
              return (
                <div
                  key={label}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none"
                >
                  <span className="w-8 h-8 rounded-xl bg-[#FF6B00]/12 border border-[#FF6B00]/25 text-[#FF6B00] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                    {label}
                  </span>
                </div>
              )
            })}
          </div>
        )}

        {/* Website Packages Grid */}
        <div className="grid lg:grid-cols-3 gap-3.5 sm:gap-6">
          {t.packages.map((pkg, idx) => {
            const Icon =
              PACKAGE_ICONS[pkg.id as keyof typeof PACKAGE_ICONS] ?? Globe
            const href = pkg.linkUrl?.trim() || buildWhatsAppUrl(pkg.title)
            const isExternal = /^https?:\/\//i.test(href)

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`group relative rounded-2xl sm:rounded-3xl p-4 sm:p-8 flex flex-col justify-between overflow-hidden transition-all duration-300 ${
                  pkg.featured
                    ? 'bg-white dark:bg-[#111114] border-2 border-[#FF6B00]/70 shadow-xl shadow-[#FF6B00]/10'
                    : 'bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 hover:border-[#FF6B00]/60 shadow-sm hover:shadow-md dark:shadow-none'
                }`}
              >
                <div className="absolute -top-24 -end-24 w-48 h-48 orange-glow opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between gap-2.5 mb-3.5 sm:mb-6">
                    <div
                      className={`w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center transition-colors duration-300 ${
                        pkg.featured
                          ? 'bg-[#FF6B00] text-white shadow-lg shadow-[#FF6B00]/30'
                          : 'bg-[#FF6B00]/12 border border-[#FF6B00]/25 text-[#FF6B00] group-hover:bg-[#FF6B00] group-hover:text-white'
                      }`}
                    >
                      <Icon className="w-4.5 h-4.5 sm:w-6 sm:h-6" />
                    </div>

                    {pkg.badge && (
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[11px] sm:text-xs font-bold ${
                          pkg.featured
                            ? 'bg-[#FF6B00]/15 text-[#E05D00] dark:text-[#FF8A33] border border-[#FF6B00]/30'
                            : 'bg-zinc-100 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/10'
                        }`}
                      >
                        {pkg.featured && <Sparkles className="w-3 h-3" />}
                        <span>{pkg.badge}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-base sm:text-2xl font-bold text-zinc-950 dark:text-white mb-1.5 sm:mb-3 group-hover:text-[#FF6B00] dark:group-hover:text-[#FF8A33] transition-colors">
                    {pkg.title}
                  </h3>

                  <p className="text-xs sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-3.5 sm:mb-6">
                    {pkg.description}
                  </p>

                  <ul className="space-y-1.5 sm:space-y-2.5 mb-4 sm:mb-8">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 sm:gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                  className={`w-full inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-5 sm:py-3.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    pkg.featured
                      ? 'text-white bg-[#FF6B00] hover:bg-[#FF8A33] shadow-lg shadow-[#FF6B00]/25'
                      : 'text-zinc-900 dark:text-white bg-zinc-100 dark:bg-white/5 hover:bg-[#FF6B00] hover:text-white border border-zinc-200 dark:border-white/10 hover:border-[#FF6B00]'
                  }`}
                >
                  <span>{t.ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
