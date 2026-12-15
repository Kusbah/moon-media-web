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
    <section id="services" className="py-14 sm:py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl mb-10 sm:mb-16"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00] mb-2.5 sm:mb-3">
            {t.eyebrow}
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-950 dark:text-white tracking-tight leading-tight mb-3 sm:mb-4">
            {t.title}
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-lg leading-relaxed">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-6 gap-4 sm:gap-5">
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

            const href = (item.linkUrl ?? '#contact').trim()
            const isExternal = /^https?:\/\//i.test(href)
            const cardClasses = `${colSpan} group relative rounded-2xl sm:rounded-3xl p-5 sm:p-8 bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 hover:border-[#FF6B00]/60 shadow-sm hover:shadow-md dark:shadow-none transition-all duration-300 flex flex-col justify-between overflow-hidden ${href ? 'cursor-pointer' : ''}`

            const cardInner = (
              <>
                <div className="absolute -top-24 -end-24 w-48 h-48 orange-glow opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#FF6B00]/12 border border-[#FF6B00]/25 text-[#FF6B00] flex items-center justify-center group-hover:bg-[#FF6B00] group-hover:text-white transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    {href && (
                      <span
                        aria-hidden="true"
                        className="w-9 h-9 rounded-full border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-500 dark:text-zinc-400 group-hover:text-white group-hover:border-[#FF6B00] group-hover:bg-[#FF6B00] transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mb-3 group-hover:text-[#FF6B00] dark:group-hover:text-[#FF8A33] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-100 dark:border-white/5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-zinc-100 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </>
            )

            return href ? (
              <motion.a
                key={item.id}
                href={href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noreferrer' : undefined}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className={cardClasses}
              >
                {cardInner}
              </motion.a>
            ) : (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className={cardClasses}
              >
                {cardInner}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
