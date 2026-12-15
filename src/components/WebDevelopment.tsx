import { type CSSProperties } from 'react'
import { motion } from 'framer-motion'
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

  if (!t) return null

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

        {/* Live Moving Website Samples Showcase Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="mb-14 rounded-3xl p-5 sm:p-7 bg-zinc-100/80 dark:bg-[#0D0D10] border border-zinc-200 dark:border-white/10"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF6B00] mb-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>
                  {lang === 'ar' ? 'نماذج حيّة ومتحركة من أعمالنا' : 'Live Moving Samples of Our Work'}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-zinc-950 dark:text-white">
                {lang === 'ar'
                  ? 'متاجر ومواقع إلكترونية حقيقية تعمل الآن'
                  : 'Real E-Commerce Stores & Websites Running Live'}
              </h3>
            </div>

            {onOpenShowcase && (
              <button
                type="button"
                onClick={() => onOpenShowcase()}
                className="inline-flex items-center gap-1.5 self-start sm:self-auto px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-[#FF6B00] bg-[#FF6B00]/10 hover:bg-[#FF6B00] hover:text-white border border-[#FF6B00]/30 transition-all cursor-pointer"
              >
                <span>{lang === 'ar' ? 'عرض الصفحة الكاملة' : 'Open Full Showcase'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WEBSITE_SAMPLES.map((site, idx) => (
              <motion.div
                key={site.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="group rounded-2xl overflow-hidden bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 hover:border-[#FF6B00]/60 shadow-sm hover:shadow-xl hover:shadow-[#FF6B00]/10 transition-all flex flex-col"
              >
                {/* Mini Browser Bar */}
                <div
                  dir="ltr"
                  className="px-3 py-2 bg-zinc-100 dark:bg-[#18181D] border-b border-zinc-200 dark:border-white/10 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-rose-400/90" />
                    <span className="w-2 h-2 rounded-full bg-amber-400/90" />
                    <span className="w-2 h-2 rounded-full bg-emerald-400/90" />
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 truncate">
                    {site.displayUrl}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                </div>

                {/* Moving Auto-Scroll Preview */}
                <div
                  onClick={() => onOpenShowcase?.(site.id)}
                  className="relative aspect-[16/11] w-full overflow-hidden bg-zinc-950 cursor-pointer"
                >
                  <img
                    src={site.previewImage}
                    alt={site.title[lang]}
                    style={{ '--scroll-duration': `${site.scrollDurationSec}s` } as CSSProperties}
                    className="w-full h-auto min-h-[210%] object-cover object-top animate-website-scroll pause-on-hover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FF6B00] text-white text-xs font-bold shadow-lg">
                      <Eye className="w-3.5 h-3.5" />
                      <span>{lang === 'ar' ? 'معاينة' : 'Preview'}</span>
                    </span>
                  </div>
                </div>

                {/* Mini Footer */}
                <div className="p-3.5 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenShowcase?.(site.id)}
                    className="text-start min-w-0 cursor-pointer"
                  >
                    <div className="text-xs font-bold text-zinc-900 dark:text-white group-hover:text-[#FF6B00] transition-colors truncate">
                      {site.client[lang]}
                    </div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                      {site.badge[lang]}
                    </div>
                  </button>

                  <a
                    href={site.url}
                    target="_blank"
                    rel="noreferrer"
                    title={site.url}
                    aria-label={site.title[lang]}
                    className="w-8 h-8 rounded-xl bg-zinc-100 dark:bg-white/5 hover:bg-[#FF6B00] text-zinc-600 dark:text-zinc-300 hover:text-white flex items-center justify-center shrink-0 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            ))}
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
        <div className="grid lg:grid-cols-3 gap-6">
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
                className={`group relative rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex flex-col justify-between overflow-hidden transition-all duration-300 ${
                  pkg.featured
                    ? 'bg-white dark:bg-[#111114] border-2 border-[#FF6B00]/70 shadow-xl shadow-[#FF6B00]/10'
                    : 'bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 hover:border-[#FF6B00]/60 shadow-sm hover:shadow-md dark:shadow-none'
                }`}
              >
                <div className="absolute -top-24 -end-24 w-48 h-48 orange-glow opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-300 ${
                        pkg.featured
                          ? 'bg-[#FF6B00] text-white shadow-lg shadow-[#FF6B00]/30'
                          : 'bg-[#FF6B00]/12 border border-[#FF6B00]/25 text-[#FF6B00] group-hover:bg-[#FF6B00] group-hover:text-white'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    {pkg.badge && (
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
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

                  <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white mb-3 group-hover:text-[#FF6B00] dark:group-hover:text-[#FF8A33] transition-colors">
                    {pkg.title}
                  </h3>

                  <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                    {pkg.description}
                  </p>

                  <ul className="space-y-2.5 mb-8">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold transition-all ${
                    pkg.featured
                      ? 'text-white bg-[#FF6B00] hover:bg-[#FF8A33] shadow-lg shadow-[#FF6B00]/25'
                      : 'text-zinc-900 dark:text-white bg-zinc-100 dark:bg-white/5 hover:bg-[#FF6B00] hover:text-white border border-zinc-200 dark:border-white/10 hover:border-[#FF6B00]'
                  }`}
                >
                  <span>{t.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
