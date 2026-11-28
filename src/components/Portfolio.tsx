import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { InstagramIcon } from './Icons'
import { BRAND, CONTENT, type Lang } from '../data/content'

interface PortfolioProps {
  lang: Lang
}

export function Portfolio({ lang }: PortfolioProps) {
  const t = CONTENT[lang].portfolio
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const filtered =
    activeCategory === 'all'
      ? t.items
      : t.items.filter((item) => item.category === activeCategory)

  return (
    <section id="work" className="py-24 sm:py-32 bg-[#0D0D10] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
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

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start lg:self-auto px-5 py-3 rounded-full text-sm font-semibold text-white bg-white/5 hover:bg-[#FF6B00] border border-white/10 hover:border-[#FF6B00] transition-all"
          >
            <InstagramIcon className="w-4 h-4" />
            <span>{t.viewAll}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          {t.categories.map((cat) => {
            const active = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#FF6B00] text-white shadow-lg shadow-[#FF6B00]/25'
                    : 'bg-white/5 text-zinc-300 hover:bg-white/10 border border-white/10'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.a
                layout
                key={item.id}
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="group rounded-3xl overflow-hidden bg-[#111114] border border-white/10 hover:border-[#FF6B00]/60 transition-all flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-transparent to-transparent opacity-80" />
                  <span className="absolute top-4 start-4 px-3 py-1 rounded-full text-xs font-semibold bg-black/70 backdrop-blur-md text-[#FF8A33] border border-white/10">
                    {item.tag}
                  </span>
                  <div className="absolute top-4 end-4 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FF6B00] mb-1.5">
                    {item.client}
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#FF8A33] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
