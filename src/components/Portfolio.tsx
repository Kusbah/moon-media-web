import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Send,
} from 'lucide-react'
import { InstagramIcon } from './Icons'
import { type Lang, type PortfolioItem } from '../data/content'
import { useContent } from '../context/ContentContext'

interface PortfolioProps {
  lang: Lang
}

export function Portfolio({ lang }: PortfolioProps) {
  const { siteData } = useContent()
  const brand = siteData.brand
  const t = siteData.content[lang].portfolio
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [activeFrame, setActiveFrame] = useState(0)

  const selectedItem: PortfolioItem | null =
    selectedId ? t.items.find((i) => i.id === selectedId) ?? null : null

  const activeGallery = selectedItem
    ? selectedItem.gallery.length > 0
      ? selectedItem.gallery
      : [{ image: selectedItem.image, caption: selectedItem.title }]
    : []

  const safeFrameIndex = activeGallery.length > 0 ? activeFrame % activeGallery.length : 0

  const filtered =
    activeCategory === 'all'
      ? t.items
      : t.items.filter((item) => item.category === activeCategory)

  const openModal = (id: string) => {
    setSelectedId(id)
    setActiveFrame(0)
  }

  const closeModal = () => setSelectedId(null)

  useEffect(() => {
    if (!selectedItem) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedId(null)
      } else if (e.key === 'ArrowRight') {
        setActiveFrame((prev) => (prev + 1) % Math.max(activeGallery.length, 1))
      } else if (e.key === 'ArrowLeft') {
        setActiveFrame(
          (prev) =>
            (prev - 1 + Math.max(activeGallery.length, 1)) % Math.max(activeGallery.length, 1)
        )
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [selectedItem, activeGallery.length])

  const getWhatsAppSimilarUrl = (item: PortfolioItem) => {
    const msg =
      lang === 'ar'
        ? `مرحباً شركة مون ميديا، أعجبني نموذج العمل (${item.client} - ${item.title}) وأرغب بطلب عمل مشابه.`
        : `Hi Moon Media, I loved your work sample (${item.client} - ${item.title}) and would like to request a similar project.`
    return `${brand.whatsappUrl}?text=${encodeURIComponent(msg)}`
  }

  return (
    <section id="work" className="py-14 sm:py-24 lg:py-32 bg-zinc-100/80 dark:bg-[#0D0D10] border-y border-zinc-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8 mb-8 sm:mb-12"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00] mb-2.5 sm:mb-3">
              {t.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-950 dark:text-white tracking-tight leading-tight mb-3 sm:mb-4">
              {t.title}
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-lg leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <a
            href={brand.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start lg:self-auto px-5 py-3 rounded-full text-sm font-semibold text-zinc-900 dark:text-white bg-white dark:bg-white/5 hover:bg-[#FF6B00] hover:text-white border border-zinc-200 dark:border-white/10 hover:border-[#FF6B00] transition-all shadow-sm dark:shadow-none"
          >
            <InstagramIcon className="w-4 h-4" />
            <span>{t.viewAll}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          {t.categories.map((cat) => {
            const active = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#FF6B00] text-white shadow-lg shadow-[#FF6B00]/25'
                    : 'bg-white dark:bg-white/5 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10'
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
              <motion.button
                layout
                type="button"
                key={item.id}
                onClick={() => openModal(item.id)}
                initial={{ opacity: 0, scale: 0.95, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35 }}
                className="group text-start rounded-3xl overflow-hidden bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 hover:border-[#FF6B00]/60 shadow-sm hover:shadow-md dark:shadow-none transition-all flex flex-col cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FF6B00]/60"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent dark:from-[#111114] dark:via-[#111114]/15 dark:to-transparent opacity-85" />
                  <span className="absolute top-4 start-4 px-3 py-1 rounded-full text-xs font-semibold bg-black/70 backdrop-blur-md text-[#FF8A33] border border-white/10">
                    {item.tag}
                  </span>

                  {/* Hover sample pill */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF6B00] text-white text-xs font-bold shadow-xl shadow-black/50">
                      <Eye className="w-3.5 h-3.5" />
                      <span>{t.viewSample}</span>
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:p-6 flex-1 flex flex-col w-full">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FF6B00] mb-1.5">
                    {item.client}
                  </span>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2 group-hover:text-[#FF6B00] dark:group-hover:text-[#FF8A33] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Work Sample Showcase Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/15 shadow-2xl overflow-hidden my-auto"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="absolute top-4 end-4 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-[#FF6B00] text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid lg:grid-cols-12">
                {/* Left: Interactive Gallery */}
                <div className="lg:col-span-7 bg-zinc-100 dark:bg-[#09090B] flex flex-col">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={`${activeGallery[safeFrameIndex].image}-${safeFrameIndex}`}
                        src={activeGallery[safeFrameIndex].image}
                        alt={activeGallery[safeFrameIndex].caption}
                        initial={{ opacity: 0.3, scale: 1.03 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.3 }}
                        transition={{ duration: 0.25 }}
                        className="w-full h-full object-cover"
                      />
                    </AnimatePresence>

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 pt-10">
                      <p className="text-xs sm:text-sm text-zinc-200 font-medium">
                        {activeGallery[safeFrameIndex].caption}
                      </p>
                    </div>

                    {/* Prev / Next arrows */}
                    <button
                      type="button"
                      onClick={() =>
                        setActiveFrame(
                          (prev) => (prev - 1 + activeGallery.length) % activeGallery.length
                        )
                      }
                      aria-label="Previous frame"
                      className="absolute start-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-[#FF6B00] text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveFrame((prev) => (prev + 1) % activeGallery.length)
                      }
                      aria-label="Next frame"
                      className="absolute end-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-[#FF6B00] text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Thumbnails */}
                  <div className="p-4 border-t border-zinc-200 dark:border-white/10">
                    <div className="text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-semibold mb-2.5">
                      {t.modal.sampleFrames} ({safeFrameIndex + 1}/{activeGallery.length})
                    </div>
                    <div className="grid grid-cols-3 gap-2.5">
                      {activeGallery.map((frame, idx) => (
                        <button
                          key={`${frame.caption}-${idx}`}
                          type="button"
                          onClick={() => setActiveFrame(idx)}
                          className={`relative aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                            idx === safeFrameIndex
                              ? 'border-[#FF6B00] ring-2 ring-[#FF6B00]/30'
                              : 'border-zinc-200 dark:border-white/10 opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={frame.image}
                            alt={frame.caption}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Case Study Info & CTAs */}
                <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-6">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF6B00]/15 text-[#E05D00] dark:text-[#FF8A33] text-xs font-bold mb-3">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{selectedItem.tag}</span>
                    </div>

                    <p className="text-xs font-bold uppercase tracking-wider text-[#FF6B00] mb-1">
                      {selectedItem.client}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-950 dark:text-white leading-snug mb-3">
                      {selectedItem.title}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                      {selectedItem.description}
                    </p>

                    <div className="mb-5">
                      <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                        {t.modal.specsLabel}
                      </div>
                      <div className="px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 text-xs text-zinc-700 dark:text-zinc-300 font-medium">
                        {selectedItem.specs}
                      </div>
                    </div>

                    <div>
                      <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2.5">
                        {t.modal.deliverablesLabel}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectedItem.deliverables.map((d) => (
                          <span
                            key={d}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-zinc-100 dark:bg-white/5 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-white/10"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#FF6B00]" />
                            <span>{d}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-4 border-t border-zinc-200 dark:border-white/10">
                    <a
                      href={getWhatsAppSimilarUrl(selectedItem)}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold text-white bg-[#FF6B00] hover:bg-[#FF8A33] transition-all shadow-lg shadow-[#FF6B00]/25"
                    >
                      <Send className="w-4 h-4" />
                      <span>{t.modal.bookSimilar}</span>
                    </a>

                    <a
                      href={selectedItem.reelUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-zinc-700 dark:text-zinc-200 bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 transition-colors"
                    >
                      <InstagramIcon className="w-4 h-4" />
                      <span>{t.modal.watchInstagram}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
