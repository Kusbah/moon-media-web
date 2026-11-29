import { motion } from 'framer-motion'
import { type Lang } from '../data/content'
import { useContent } from '../context/ContentContext'

interface ProcessProps {
  lang: Lang
}

export function Process({ lang }: ProcessProps) {
  const { siteData } = useContent()
  const t = siteData.content[lang].process

  return (
    <section id="process" className="py-24 sm:py-32 bg-[#0D0D10] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00] mb-3">
            {t.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {t.title}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="rounded-3xl p-7 bg-[#111114] border border-white/10 hover:border-[#FF6B00]/50 transition-colors relative"
            >
              <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-[#FF6B00] to-[#FF6B00]/20 block mb-5">
                {step.num}
              </span>
              <h3 className="text-lg font-bold text-white mb-2.5">{step.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
