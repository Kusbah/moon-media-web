import { motion } from 'framer-motion'
import { Award, Calendar, Clock, Sparkles, ArrowUpRight } from 'lucide-react'
import { type Lang } from '../data/content'
import { useContent } from '../context/ContentContext'

interface AcademyProps {
  lang: Lang
}

export function Academy({ lang }: AcademyProps) {
  const { siteData } = useContent()
  const brand = siteData.brand
  const t = siteData.content[lang].academy
  const icons = [Calendar, Clock, Award]

  const enrollMessage = encodeURIComponent(
    lang === 'ar'
      ? 'مرحباً مون ميديا، أرغب بالاستفسار والتسجيل في الدورات التدريبية.'
      : 'Hi Moon Media, I would like to inquire and enroll in your upcoming training courses.'
  )

  return (
    <section id="academy" className="py-14 sm:py-24 lg:py-32 relative overflow-hidden">
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.45, 0.7, 0.45] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] orange-glow pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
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

            {/* Flagship course card */}
            <div className="rounded-2xl sm:rounded-3xl p-5 sm:p-7 bg-white dark:bg-[#111114] border border-[#FF6B00]/40 shadow-xl shadow-[#FF6B00]/10 mb-5 sm:mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF6B00]/15 text-[#E05D00] dark:text-[#FF8A33] text-xs font-bold mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.featuredBadge}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white mb-3">
                {t.featuredTitle}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                {t.featuredDesc}
              </p>

              <div className="grid grid-cols-3 gap-3 mb-6">
                {t.highlights.map((h, i) => {
                  const Icon = icons[i % icons.length]
                  return (
                    <div
                      key={`${h.label}-${i}`}
                      className="rounded-2xl p-3 bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10"
                    >
                      <Icon className="w-4 h-4 text-[#FF6B00] mb-1.5" />
                      <div className="text-sm font-bold text-zinc-900 dark:text-white">{h.value}</div>
                      <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{h.label}</div>
                    </div>
                  )
                })}
              </div>

              {(() => {
                const ctaHref = t.ctaUrl?.trim() || `${brand.whatsappUrl}?text=${enrollMessage}`
                const isExternal = /^https?:\/\//i.test(ctaHref)
                return (
                  <a
                    href={ctaHref}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer' : undefined}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-[#FF6B00] hover:bg-[#FF8A33] transition-all shadow-lg shadow-[#FF6B00]/25"
                  >
                    <span>{t.cta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )
              })()}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6 space-y-5"
          >
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="group rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/10 shadow-xl dark:shadow-2xl"
            >
              <img
                src="/images/portfolio-academy.jpg"
                alt="Moon Media Studio & Academy"
                className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-4">
              {t.otherTracks.map((track) => {
                const href = track.linkUrl?.trim()
                const isExternal = href ? /^https?:\/\//i.test(href) : false
                const content = (
                  <>
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h4 className="text-base font-bold text-zinc-900 dark:text-white group-hover:text-[#FF6B00] dark:group-hover:text-[#FF8A33] transition-colors">
                        {track.title}
                      </h4>
                      {href && (
                        <ArrowUpRight className="w-4 h-4 text-zinc-500 dark:text-zinc-400 group-hover:text-[#FF6B00] shrink-0 transition-colors" />
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {track.desc}
                    </p>
                  </>
                )
                return href ? (
                  <a
                    key={track.title}
                    href={href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer' : undefined}
                    className="group block rounded-2xl p-5 bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 hover:border-[#FF6B00]/50 shadow-sm dark:shadow-none transition-colors cursor-pointer"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={track.title}
                    className="rounded-2xl p-5 bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 hover:border-[#FF6B00]/40 shadow-sm dark:shadow-none transition-colors"
                  >
                    {content}
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
