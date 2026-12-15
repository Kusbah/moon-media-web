import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { CustomSection } from '../context/ContentContext'

interface CustomSectionBlockProps {
  section: CustomSection
}

export function CustomSectionBlock({ section }: CustomSectionBlockProps) {
  const isExternal = /^https?:\/\//i.test(section.ctaUrl)

  const ctaButton = section.ctaText?.trim() ? (
    <a
      href={section.ctaUrl || '#contact'}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold text-white bg-[#FF6B00] hover:bg-[#FF8A33] transition-all shadow-lg shadow-[#FF6B00]/25 hover:shadow-[#FF6B00]/40"
    >
      <span>{section.ctaText}</span>
      <ArrowUpRight className="w-4 h-4" />
    </a>
  ) : null

  if (section.layout === 'banner') {
    return (
      <section id={section.id} className="py-20 sm:py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-3xl overflow-hidden border border-[#FF6B00]/30 bg-white dark:bg-[#111114] p-8 sm:p-14 text-center shadow-xl dark:shadow-2xl"
          >
            {section.image && (
              <>
                <img
                  src={section.image}
                  alt={section.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-15 dark:opacity-25"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/85 to-white/95 dark:from-[#09090B]/70 dark:via-[#09090B]/75 dark:to-[#09090B]/90" />
              </>
            )}
            <div className="relative z-10 max-w-3xl mx-auto">
              {section.eyebrow && (
                <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00] mb-3">
                  {section.eyebrow}
                </span>
              )}
              <h2 className="text-3xl sm:text-5xl font-extrabold text-zinc-950 dark:text-white tracking-tight leading-tight mb-4">
                {section.title}
              </h2>
              {section.subtitle && (
                <p className="text-zinc-700 dark:text-zinc-300 text-base sm:text-lg leading-relaxed mb-4">
                  {section.subtitle}
                </p>
              )}
              {section.body && (
                <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed whitespace-pre-line mb-8">
                  {section.body}
                </p>
              )}
              {ctaButton}
            </div>
          </motion.div>
        </div>
      </section>
    )
  }

  if (section.layout === 'text-only' || !section.image) {
    return (
      <section
        id={section.id}
        className="py-24 sm:py-32 bg-zinc-100/80 dark:bg-[#0D0D10] border-y border-zinc-200 dark:border-white/5 relative transition-colors duration-300"
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {section.eyebrow && (
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00] mb-3">
                {section.eyebrow}
              </span>
            )}
            <h2 className="text-3xl sm:text-5xl font-extrabold text-zinc-950 dark:text-white tracking-tight leading-tight mb-5">
              {section.title}
            </h2>
            {section.subtitle && (
              <p className="text-zinc-700 dark:text-zinc-300 text-base sm:text-lg leading-relaxed mb-5">
                {section.subtitle}
              </p>
            )}
            {section.body && (
              <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed whitespace-pre-line mb-8">
                {section.body}
              </p>
            )}
            {ctaButton}
          </motion.div>
        </div>
      </section>
    )
  }

  const imageFirst = section.layout === 'image-left'

  return (
    <section id={section.id} className="py-24 sm:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`lg:col-span-6 ${imageFirst ? 'lg:order-2' : 'lg:order-1'}`}
          >
            {section.eyebrow && (
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00] mb-3">
                {section.eyebrow}
              </span>
            )}
            <h2 className="text-3xl sm:text-5xl font-extrabold text-zinc-950 dark:text-white tracking-tight leading-tight mb-4">
              {section.title}
            </h2>
            {section.subtitle && (
              <p className="text-zinc-700 dark:text-zinc-300 text-base sm:text-lg leading-relaxed mb-4">
                {section.subtitle}
              </p>
            )}
            {section.body && (
              <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed whitespace-pre-line mb-8">
                {section.body}
              </p>
            )}
            {ctaButton}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className={`lg:col-span-6 ${imageFirst ? 'lg:order-1' : 'lg:order-2'}`}
          >
            <div className="rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/10 shadow-xl dark:shadow-2xl bg-white dark:bg-[#111114]">
              <img
                src={section.image}
                alt={section.title}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
