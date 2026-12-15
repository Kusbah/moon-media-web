import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Globe,
  Search,
  ExternalLink,
  Eye,
  X,
  Play,
  Pause,
  Monitor,
  Smartphone,
  Sparkles,
  CheckCircle2,
  Send,
  ArrowUpRight,
  Layers,
} from 'lucide-react'
import type { Lang } from '../data/content'
import {
  WEBSITE_SAMPLES,
  WEBSITE_SHOWCASE_COPY,
  type WebsiteCategory,
  type WebsiteSampleItem,
} from '../data/websiteSamples'
import { useContent } from '../context/ContentContext'

interface WebsiteShowcaseProps {
  lang: Lang
  initialSampleId?: string | null
}

export function WebsiteShowcase({ lang, initialSampleId = null }: WebsiteShowcaseProps) {
  const { siteData } = useContent()
  const brand = siteData.brand
  const t = WEBSITE_SHOWCASE_COPY[lang]
  const isAr = lang === 'ar'

  const [activeCategory, setActiveCategory] = useState<WebsiteCategory>('all')
  const [search, setSearch] = useState('')
  const [autoMotion, setAutoMotion] = useState(true)
  const [selectedSite, setSelectedSite] = useState<WebsiteSampleItem | null>(null)
  const [previewMode, setPreviewMode] = useState<'motion' | 'live'>('motion')
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop')

  useEffect(() => {
    const syncFromQuery = () => {
      const params = new URLSearchParams(window.location.search)
      const siteId = params.get('site') || initialSampleId
      if (!siteId) return
      const found = WEBSITE_SAMPLES.find((s) => s.id === siteId)
      if (found) {
        setSelectedSite(found)
        setPreviewMode('motion')
        setViewportMode('desktop')
      }
    }
    syncFromQuery()
    window.addEventListener('popstate', syncFromQuery)
    return () => window.removeEventListener('popstate', syncFromQuery)
  }, [initialSampleId])

  useEffect(() => {
    if (!selectedSite) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSite(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedSite])

  const filteredSites = useMemo(() => {
    const q = search.trim().toLowerCase()
    return WEBSITE_SAMPLES.filter((site) => {
      const catOk = activeCategory === 'all' || site.category === activeCategory
      const textOk =
        !q ||
        site.title[lang].toLowerCase().includes(q) ||
        site.client[lang].toLowerCase().includes(q) ||
        site.description[lang].toLowerCase().includes(q) ||
        site.displayUrl.toLowerCase().includes(q) ||
        site.features[lang].some((f) => f.toLowerCase().includes(q))
      return catOk && textOk
    })
  }, [activeCategory, search, lang])

  const openPreview = (site: WebsiteSampleItem, mode: 'motion' | 'live' = 'motion') => {
    setSelectedSite(site)
    setPreviewMode(mode === 'live' && !site.canEmbed ? 'motion' : mode)
    setViewportMode('desktop')
  }

  const buildOrderWhatsAppUrl = (site?: WebsiteSampleItem) => {
    const msg = site
      ? isAr
        ? `مرحباً مون ميديا 🌙، أعجبني نموذج الموقع (${site.client.ar} - ${site.url}) وأرغب ببناء موقع إلكتروني مشابه لعلامتي التجارية.`
        : `Hello Moon Media 🌙, I loved your website sample (${site.client.en} - ${site.url}) and would like to build a similar website for my brand.`
      : isAr
        ? 'مرحباً مون ميديا 🌙، أرغب ببدء مشروع بناء موقع إلكتروني أو متجر لعلامتي التجارية.'
        : 'Hello Moon Media 🌙, I would like to start a website or online store project for my brand.'
    const sep = brand.whatsappUrl.includes('?') ? '&' : '?'
    return `${brand.whatsappUrl}${sep}text=${encodeURIComponent(msg)}`
  }

  const marqueeItems = [...WEBSITE_SAMPLES, ...WEBSITE_SAMPLES]

  return (
    <section
      id="websites-showcase"
      className="py-16 sm:py-24 lg:py-32 relative overflow-hidden scroll-mt-20"
    >
      {/* Ambient animated glow orbs */}
      <motion.div
        animate={{ y: [0, -18, 0], opacity: [0.45, 0.7, 0.45] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-20 end-0 w-[480px] h-[480px] rounded-full orange-glow blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 16, 0], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-20 start-0 w-[420px] h-[420px] rounded-full orange-glow blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative">
        {/* Header + Controls (Store-like layout) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00] mb-2.5 sm:mb-3">
              <Globe className="w-3.5 h-3.5" />
              <span>{t.eyebrow}</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold tracking-normal">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {WEBSITE_SAMPLES.length} {t.liveCountLabel}
              </span>
            </span>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-950 dark:text-white tracking-tight leading-tight">
              {t.title}
            </h1>
            <p className="mt-3 sm:mt-4 text-zinc-600 dark:text-zinc-400 text-sm sm:text-lg leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search input */}
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-56 sm:w-64 ps-10 pe-4 py-2.5 rounded-full bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 focus:border-[#FF6B00] focus:outline-none text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 transition-colors"
              />
            </div>

            {/* Auto-motion toggle */}
            <button
              type="button"
              onClick={() => setAutoMotion((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                autoMotion
                  ? 'bg-[#FF6B00]/12 border-[#FF6B00]/40 text-[#E05D00] dark:text-[#FF8A33]'
                  : 'bg-white dark:bg-[#111114] border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300'
              }`}
            >
              {autoMotion ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{autoMotion ? t.motionOn : t.motionOff}</span>
            </button>

            {/* Custom project CTA */}
            <a
              href={buildOrderWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="btn-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white bg-[#FF6B00] hover:bg-[#FF8A33] transition-all shadow-lg shadow-[#FF6B00]/25"
            >
              <span>{t.requestCustom}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* Continuous Moving Marquee Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12 rounded-3xl bg-white/80 dark:bg-[#111114]/80 border border-zinc-200 dark:border-white/10 py-4 overflow-hidden shadow-sm dark:shadow-none"
        >
          <div className="px-5 pb-3 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold text-zinc-700 dark:text-zinc-300">
              <Sparkles className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>{t.marqueeLabel}</span>
            </span>
            <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
              {t.movingHint}
            </span>
          </div>

          <div className="marquee-wrapper overflow-hidden" dir="ltr">
            <div
              className="animate-marquee gap-4 px-4"
              style={{ animationPlayState: autoMotion ? 'running' : 'paused' }}
            >
              {marqueeItems.map((site, idx) => (
                <button
                  key={`${site.id}-marquee-${idx}`}
                  type="button"
                  onClick={() => openPreview(site, 'motion')}
                  className="group/chip shrink-0 flex items-center gap-3 px-3.5 py-2 rounded-2xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 hover:border-[#FF6B00]/60 transition-all cursor-pointer"
                >
                  <div className="w-14 h-10 rounded-lg overflow-hidden border border-zinc-200 dark:border-white/10 shrink-0">
                    <img
                      src={site.previewImage}
                      alt={site.title[lang]}
                      className="w-full h-full object-cover object-top group-hover/chip:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xs font-bold text-zinc-900 dark:text-white group-hover/chip:text-[#FF6B00] transition-colors">
                        {site.client[lang]}
                      </span>
                    </div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400 font-mono">
                      {site.displayUrl}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Category Filter Pills (Store-style) */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          {t.categories.map((cat) => {
            const active = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'text-white'
                    : 'bg-white dark:bg-white/5 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="websitesCategoryPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#FF6B00] shadow-lg shadow-[#FF6B00]/25 -z-0"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            )
          })}
        </div>

        {/* Showcase Grid (Store-like Cards with Moving Browser Previews) */}
        {filteredSites.length === 0 ? (
          <div className="rounded-3xl p-12 text-center bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10">
            <p className="text-zinc-500 dark:text-zinc-400 text-base">{t.noResults}</p>
          </div>
        ) : (
          <motion.div layout className="grid md:grid-cols-2 gap-7">
            <AnimatePresence mode="popLayout">
              {filteredSites.map((site, idx) => (
                <motion.article
                  layout
                  key={site.id}
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="group rounded-3xl overflow-hidden bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 hover:border-[#FF6B00]/60 shadow-sm hover:shadow-2xl hover:shadow-[#FF6B00]/10 transition-all duration-300 flex flex-col"
                >
                  {/* Browser Frame Header */}
                  <div
                    dir="ltr"
                    className="px-4 py-3 bg-zinc-100 dark:bg-[#18181D] border-b border-zinc-200 dark:border-white/10 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
                    </div>

                    <a
                      href={site.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 max-w-[260px] truncate px-3 py-1 rounded-full bg-white dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 text-[11px] font-mono text-zinc-600 dark:text-zinc-300 hover:text-[#FF6B00] text-center transition-colors"
                    >
                      https://{site.displayUrl}
                    </a>

                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      {t.liveBadge}
                    </span>
                  </div>

                  {/* Moving Auto-Scrolling Website Viewport */}
                  <div
                    onClick={() => openPreview(site, 'motion')}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950 cursor-pointer"
                  >
                    <img
                      src={site.previewImage}
                      alt={site.title[lang]}
                      style={
                        {
                          '--scroll-duration': `${site.scrollDurationSec}s`,
                          animationPlayState: autoMotion ? 'running' : 'paused',
                        } as CSSProperties
                      }
                      className="w-full h-auto min-h-[210%] object-cover object-top animate-website-scroll pause-on-hover select-none"
                    />

                    {/* Subtle top/bottom vignette */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    {/* Category badge */}
                    <span className="absolute top-3 start-3 px-3 py-1 rounded-full text-xs font-bold bg-black/75 backdrop-blur-md text-[#FF8A33] border border-white/15">
                      {site.badge[lang]}
                    </span>

                    {/* Hover action overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 p-4">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          openPreview(site, 'motion')
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FF6B00] hover:bg-[#FF8A33] text-white text-xs sm:text-sm font-bold shadow-xl cursor-pointer transition-transform hover:scale-105"
                      >
                        <Eye className="w-4 h-4" />
                        <span>{t.previewBtn}</span>
                      </button>

                      <a
                        href={site.url}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/95 hover:bg-white text-zinc-950 text-xs sm:text-sm font-bold shadow-xl transition-transform hover:scale-105"
                      >
                        <span>{t.visitBtn}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Card Details (Store-style body) */}
                  <div className="p-4 sm:p-7 flex-1 flex flex-col justify-between gap-4 sm:gap-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                          {site.client[lang]}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                          <Layers className="w-3.5 h-3.5 text-[#FF6B00]" />
                          {site.canEmbed ? t.modal.liveMode : t.modal.motionMode}
                        </span>
                      </div>

                      <h2 className="text-xl font-extrabold text-zinc-950 dark:text-white mb-2 group-hover:text-[#FF6B00] dark:group-hover:text-[#FF8A33] transition-colors">
                        {site.title[lang]}
                      </h2>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                        {site.description[lang]}
                      </p>

                      {/* Feature chips */}
                      <div className="flex flex-wrap gap-2">
                        {site.features[lang].map((feat) => (
                          <span
                            key={feat}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-zinc-100 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-white/10"
                          >
                            <CheckCircle2 className="w-3 h-3 text-[#FF6B00]" />
                            <span>{feat}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons Row */}
                    <div className="pt-4 border-t border-zinc-100 dark:border-white/10 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => openPreview(site, site.canEmbed ? 'live' : 'motion')}
                        className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF6B00] hover:bg-[#FF8A33] transition-all shadow-md shadow-[#FF6B00]/20 cursor-pointer"
                      >
                        <Eye className="w-4 h-4" />
                        <span>{t.previewBtn}</span>
                      </button>

                      <a
                        href={site.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200 bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 transition-colors"
                      >
                        <span>{t.visitBtn}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <a
                        href={buildOrderWhatsAppUrl(site)}
                        target="_blank"
                        rel="noreferrer"
                        title={t.requestSimilar}
                        aria-label={t.requestSimilar}
                        className="inline-flex items-center justify-center p-3 rounded-xl text-[#FF6B00] bg-[#FF6B00]/10 hover:bg-[#FF6B00] hover:text-white border border-[#FF6B00]/25 transition-colors"
                      >
                        <Send className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Interactive Website Preview Modal */}
      <AnimatePresence>
        {selectedSite && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSite(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/15 shadow-2xl overflow-hidden my-auto flex flex-col max-h-[92vh]"
            >
              {/* Modal Top Toolbar */}
              <div className="px-4 sm:px-6 py-4 bg-zinc-50 dark:bg-[#18181D] border-b border-zinc-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#FF6B00]/15 text-[#FF6B00] flex items-center justify-center shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-extrabold text-zinc-950 dark:text-white truncate">
                      {selectedSite.title[lang]}
                    </h3>
                    <a
                      href={selectedSite.url}
                      target="_blank"
                      rel="noreferrer"
                      dir="ltr"
                      className="text-xs font-mono text-[#FF6B00] hover:underline truncate block"
                    >
                      {selectedSite.url}
                    </a>
                  </div>
                </div>

                {/* Mode & Viewport Switchers */}
                <div className="flex flex-wrap items-center gap-2">
                  {/* Motion vs Live toggle */}
                  <div className="inline-flex p-1 rounded-full bg-zinc-200/80 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => setPreviewMode('motion')}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        previewMode === 'motion'
                          ? 'bg-[#FF6B00] text-white shadow'
                          : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white'
                      }`}
                    >
                      {t.modal.motionMode}
                    </button>
                    {selectedSite.canEmbed && (
                      <button
                        type="button"
                        onClick={() => setPreviewMode('live')}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          previewMode === 'live'
                            ? 'bg-[#FF6B00] text-white shadow'
                            : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white'
                        }`}
                      >
                        {t.modal.liveMode}
                      </button>
                    )}
                  </div>

                  {/* Desktop vs Mobile viewport toggle */}
                  <div className="hidden sm:inline-flex p-1 rounded-full bg-zinc-200/80 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => setViewportMode('desktop')}
                      title={t.modal.desktop}
                      className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                        viewportMode === 'desktop'
                          ? 'bg-white dark:bg-[#18181D] text-[#FF6B00] shadow-sm'
                          : 'text-zinc-500 dark:text-zinc-400'
                      }`}
                    >
                      <Monitor className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewportMode('mobile')}
                      title={t.modal.mobile}
                      className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                        viewportMode === 'mobile'
                          ? 'bg-white dark:bg-[#18181D] text-[#FF6B00] shadow-sm'
                          : 'text-zinc-500 dark:text-zinc-400'
                      }`}
                    >
                      <Smartphone className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedSite(null)}
                    aria-label="Close preview"
                    className="w-9 h-9 rounded-full bg-zinc-200 dark:bg-white/10 hover:bg-[#FF6B00] text-zinc-700 dark:text-white hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Modal Body: Preview + Details */}
              <div className="grid lg:grid-cols-12 flex-1 overflow-y-auto">
                {/* Preview Area */}
                <div className="lg:col-span-8 bg-zinc-100 dark:bg-[#09090B] p-4 sm:p-6 flex flex-col items-center justify-center min-h-[380px] sm:min-h-[500px]">
                  <motion.div
                    layout
                    transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                    className={`w-full rounded-2xl overflow-hidden border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 shadow-2xl ${
                      viewportMode === 'mobile' ? 'max-w-[390px] h-[540px]' : 'h-[440px] sm:h-[520px]'
                    }`}
                  >
                    {previewMode === 'live' && selectedSite.canEmbed ? (
                      <iframe
                        src={selectedSite.url}
                        title={selectedSite.title[lang]}
                        className="w-full h-full border-0 bg-white"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full overflow-hidden relative bg-zinc-950">
                        <img
                          src={selectedSite.previewImage}
                          alt={selectedSite.title[lang]}
                          style={
                            {
                              '--scroll-duration': `${selectedSite.scrollDurationSec}s`,
                            } as CSSProperties
                          }
                          className="w-full h-auto min-h-[210%] object-cover object-top animate-website-scroll"
                        />
                      </div>
                    )}
                  </motion.div>

                  {!selectedSite.canEmbed && (
                    <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400 text-center max-w-lg">
                      {t.modal.embedNote}
                    </p>
                  )}
                </div>

                {/* Info & Action Panel */}
                <div className="lg:col-span-4 p-6 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-s border-zinc-200 dark:border-white/10">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF6B00]/15 text-[#E05D00] dark:text-[#FF8A33] text-xs font-bold mb-3">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{selectedSite.badge[lang]}</span>
                    </div>

                    <p className="text-xs font-bold uppercase tracking-wider text-[#FF6B00] mb-1">
                      {selectedSite.client[lang]}
                    </p>
                    <h4 className="text-xl font-extrabold text-zinc-950 dark:text-white mb-3">
                      {selectedSite.title[lang]}
                    </h4>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                      {selectedSite.description[lang]}
                    </p>

                    <div className="mb-5">
                      <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                        {t.modal.specsLabel}
                      </div>
                      <div className="px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 text-xs text-zinc-700 dark:text-zinc-300 font-medium leading-relaxed">
                        {selectedSite.specs[lang]}
                      </div>
                    </div>

                    <div>
                      <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2.5">
                        {t.modal.featuresLabel}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectedSite.features[lang].map((feat) => (
                          <span
                            key={feat}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-zinc-100 dark:bg-white/5 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-white/10"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#FF6B00]" />
                            <span>{feat}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-4 border-t border-zinc-200 dark:border-white/10">
                    <a
                      href={selectedSite.url}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold text-white bg-[#FF6B00] hover:bg-[#FF8A33] transition-all shadow-lg shadow-[#FF6B00]/25"
                    >
                      <span>{t.modal.openExternal}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>

                    <a
                      href={buildOrderWhatsAppUrl(selectedSite)}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-zinc-700 dark:text-zinc-200 bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 transition-colors"
                    >
                      <Send className="w-4 h-4 text-[#FF6B00]" />
                      <span>{t.modal.orderSimilar}</span>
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
