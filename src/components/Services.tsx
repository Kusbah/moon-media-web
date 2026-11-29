import { motion } from 'framer-motion'
import {
  Camera,
  Heart,
  Palette,
  TrendingUp,
  GraduationCap,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'
import { type Lang } from '../data/content'
import { useContent } from '../context/ContentContext'

interface ServicesProps {
  lang: Lang
}

const ICONS = {
  production: Camera,
  weddings: Heart,
  design: Palette,
  marketing: TrendingUp,
  training: GraduationCap,
} as const

export function Services({ lang }: ServicesProps) {
  const { siteData } = useContent()
  const t = siteData.content[lang].services

  return (
    <section id="services" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00] mb-3">
            {t.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            {t.title}
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-6 gap-5">
          {t.items.map((item, idx) => {
            const Icon = ICONS[item.id as keyof typeof ICONS] ?? Sparkles
            const colSpan =
              idx === 0
                ? 'md:col-span-4'
                : idx === 1
                ? 'md:col-span-2'
                : idx === 4
                ? 'md:col-span-2'
                : 'md:col-span-2'

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className={`${colSpan} group relative rounded-3xl p-7 sm:p-8 bg-[#111114] border border-white/10 hover:border-[#FF6B00]/60 transition-all duration-300 flex flex-col justify-between overflow-hidden`}
              >
                <div className="absolute -top-24 -end-24 w-48 h-48 orange-glow opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#FF6B00]/12 border border-[#FF6B00]/25 text-[#FF6B00] flex items-center justify-center group-hover:bg-[#FF6B00] group-hover:text-white transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <a
                      href="#contact"
                      aria-label={item.title}
                      className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 group-hover:text-white group-hover:border-[#FF6B00] transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-zinc-300 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
