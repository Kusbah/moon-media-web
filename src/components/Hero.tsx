import { motion } from 'framer-motion'
import { ArrowUpRight, Play, Sparkles } from 'lucide-react'
import { type Lang } from '../data/content'
import { useContent } from '../context/ContentContext'

interface HeroProps {
  lang: Lang
}

export function Hero({ lang }: HeroProps) {
  const { siteData } = useContent()
  const brand = siteData.brand
  const t = siteData.content[lang].hero

  return (
    <section
      id="top"
      className="relative lg:min-h-screen flex items-center pt-24 pb-14 sm:pt-28 sm:pb-20 overflow-hidden"
    >
      {/* Background image + editorial gradient overlays */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/hero-studio.jpg"
          alt="Moon Media Cinema Studio"
          className="w-full h-full object-cover object-center opacity-20 dark:opacity-45 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-50/90 via-zinc-50/75 to-zinc-50 dark:from-[#09090B]/90 dark:via-[#09090B]/70 dark:to-[#09090B]" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-50 via-zinc-50/65 to-transparent dark:from-[#09090B] dark:via-[#09090B]/60 dark:to-transparent" />
        <div className="absolute inset-0 bg-grid-pattern opacity-60 dark:opacity-40" />
        <motion.div
          animate={{ scale: [1, 1.12, 1], x: [0, 24, 0], y: [0, -18, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 end-1/4 w-[520px] h-[520px] orange-glow pointer-events-none"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], x: [0, -20, 0], y: [0, 22, 0] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 start-1/6 w-[400px] h-[400px] orange-glow opacity-50 pointer-events-none"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-white/80 dark:bg-white/5 border border-zinc-200 dark:border-white/10 backdrop-blur-md mb-5 sm:mb-7 shadow-sm dark:shadow-none">
              <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse" />
              <span className="text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-200 tracking-wide">
                {t.badge}
              </span>
            </div>

            <h1 className="text-3xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.2] mb-4 sm:mb-6">
              {t.headlineTop}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#E05D00] via-[#FF6B00] to-amber-500 dark:from-[#FF6B00] dark:via-[#FF8A33] dark:to-amber-300 mt-1 pb-2 sm:pb-3">
                {t.headlineAccent}
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-zinc-600 dark:text-zinc-300 max-w-2xl leading-relaxed mb-6 sm:mb-9">
              {t.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {(() => {
                const primaryHref = (t.primaryCtaUrl || '#contact').trim()
                const primaryExt = /^https?:\/\//i.test(primaryHref)
                const secondaryHref = (t.secondaryCtaUrl || '#work').trim()
                const secondaryExt = /^https?:\/\//i.test(secondaryHref)
                return (
                  <>
                    <motion.a
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      href={primaryHref}
                      target={primaryExt ? '_blank' : undefined}
                      rel={primaryExt ? 'noreferrer' : undefined}
                      className="btn-shimmer inline-flex items-center gap-2 px-5 py-3 sm:px-7 sm:py-4 rounded-full text-sm sm:text-base font-bold text-white bg-[#FF6B00] hover:bg-[#FF8A33] transition-all shadow-xl shadow-[#FF6B00]/30 hover:shadow-[#FF6B00]/50"
                    >
                      <span>{t.primaryCta}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </motion.a>

                    <motion.a
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      href={secondaryHref}
                      target={secondaryExt ? '_blank' : undefined}
                      rel={secondaryExt ? 'noreferrer' : undefined}
                      className="inline-flex items-center gap-2 px-5 py-3 sm:px-7 sm:py-4 rounded-full text-sm sm:text-base font-semibold text-zinc-900 dark:text-white bg-white/80 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 border border-zinc-200 dark:border-white/15 backdrop-blur-md transition-all shadow-sm dark:shadow-none"
                    >
                      <Play className="w-4 h-4 text-[#FF6B00] fill-[#FF6B00]" />
                      <span>{t.secondaryCta}</span>
                    </motion.a>
                  </>
                )
              })()}
            </div>
          </motion.div>

          {/* Right side editorial studio card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <motion.div
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="animate-float-slow relative rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/15 bg-white dark:bg-[#111114]/90 shadow-2xl shadow-zinc-300/60 dark:shadow-black/60 group"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src="/images/portfolio-commercial.jpg"
                  alt="Moon Media Commercial Production"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent dark:from-[#09090B] dark:via-[#09090B]/20 dark:to-transparent" />
                <a
                  href={brand.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute top-4 end-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs font-semibold text-white hover:border-[#FF6B00] transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#FF6B00]" />
                  <span>{brand.handle}</span>
                </a>
              </div>

              <div className="p-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#FF6B00] font-semibold mb-1">
                    {t.reelLabel}
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 font-medium">{t.reelMeta}</p>
                </div>
                <a
                  href={brand.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 shrink-0 rounded-full bg-[#FF6B00] hover:bg-[#FF8A33] text-white flex items-center justify-center transition-transform group-hover:scale-105 shadow-lg shadow-[#FF6B00]/30"
                  aria-label="Watch Reels on Instagram"
                >
                  <Play className="w-5 h-5 fill-white ms-0.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="mt-10 sm:mt-16 pt-6 sm:pt-8 border-t border-zinc-200 dark:border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {t.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.35 + idx * 0.08 }}
              whileHover={{ y: -3 }}
              className="flex flex-col"
            >
              <span className="text-2xl sm:text-4xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
