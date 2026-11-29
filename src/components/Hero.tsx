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
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
    >
      {/* Background image + editorial gradient overlays */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/hero-studio.jpg"
          alt="Moon Media Cinema Studio"
          className="w-full h-full object-cover object-center opacity-45 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/90 via-[#09090B]/70 to-[#09090B]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/60 to-transparent" />
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="absolute -top-24 end-1/4 w-[520px] h-[520px] orange-glow pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-7">
              <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse" />
              <span className="text-xs sm:text-sm font-medium text-zinc-200 tracking-wide">
                {t.badge}
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.22] mb-6">
              {t.headlineTop}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] via-[#FF8A33] to-amber-300 mt-1 pb-3">
                {t.headlineAccent}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed mb-9">
              {t.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm sm:text-base font-bold text-white bg-[#FF6B00] hover:bg-[#FF8A33] transition-all shadow-xl shadow-[#FF6B00]/30 hover:shadow-[#FF6B00]/50 hover:-translate-y-0.5"
              >
                <span>{t.primaryCta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#work"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm sm:text-base font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 backdrop-blur-md transition-all"
              >
                <Play className="w-4 h-4 text-[#FF6B00] fill-[#FF6B00]" />
                <span>{t.secondaryCta}</span>
              </a>
            </div>
          </motion.div>

          {/* Right side editorial studio card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#111114]/90 shadow-2xl shadow-black/60 group">
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src="/images/portfolio-commercial.jpg"
                  alt="Moon Media Commercial Production"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/20 to-transparent" />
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
                  <p className="text-sm text-zinc-300 font-medium">{t.reelMeta}</p>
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
            </div>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="mt-16 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {t.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-zinc-400 mt-1">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
