import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { type Lang } from '../data/content'
import { useContent } from '../context/ContentContext'

interface ProcessProps {
  lang: Lang
}

export function Process({ lang }: ProcessProps) {
  const { siteData } = useContent()
  const t = siteData.content[lang].process

  return (
    <section id="process" className="py-14 sm:py-24 lg:py-32 bg-zinc-100/80 dark:bg-[#0D0D10] border-y border-zinc-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-8 sm:mb-14"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00] mb-2.5 sm:mb-3">
            {t.eyebrow}
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
            {t.title}
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {t.steps.map((step, i) => {
            const href = step.linkUrl?.trim()
            const isExternal = href ? /^https?:\/\//i.test(href) : false
            const inner = (
              <>
                <div className="flex items-start justify-between mb-5">
                  <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-[#FF6B00] to-[#FF6B00]/20 block">
                    {step.num}
                  </span>
                  {href && (
                    <ArrowUpRight className="w-4 h-4 text-zinc-500 dark:text-zinc-400 group-hover:text-[#FF6B00] transition-colors" />
                  )}
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2.5 group-hover:text-[#FF6B00] dark:group-hover:text-[#FF8A33] transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{step.desc}</p>
              </>
            )

            return href ? (
              <motion.a
                key={step.num}
                href={href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noreferrer' : undefined}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="group block rounded-2xl sm:rounded-3xl p-5 sm:p-7 bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 hover:border-[#FF6B00]/60 shadow-sm hover:shadow-md dark:shadow-none transition-colors relative cursor-pointer"
              >
                {inner}
              </motion.a>
            ) : (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="rounded-2xl sm:rounded-3xl p-5 sm:p-7 bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 hover:border-[#FF6B00]/50 shadow-sm dark:shadow-none transition-colors relative"
              >
                {inner}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
