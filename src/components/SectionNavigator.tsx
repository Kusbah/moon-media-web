import { useEffect, useMemo, useState } from 'react'
import { ChevronUp, ChevronDown } from 'lucide-react'
import { type Lang } from '../data/content'
import { useContent } from '../context/ContentContext'

interface SectionNavigatorProps {
  lang: Lang
  sectionOrder: string[]
  hiddenSections: string[]
}

interface NavSection {
  key: string
  domId: string
  label: string
}

function getDomId(sectionKey: string): string {
  if (sectionKey === 'hero') return 'top'
  if (sectionKey === 'portfolio') return 'work'
  return sectionKey
}

export function SectionNavigator({
  lang,
  sectionOrder,
  hiddenSections,
}: SectionNavigatorProps) {
  const { siteData } = useContent()
  const t = siteData.content[lang]
  const isAr = lang === 'ar'
  const [activeIndex, setActiveIndex] = useState(0)

  const sections = useMemo<NavSection[]>(() => {
    const hidden = new Set(hiddenSections)
    const customList = t.customSections ?? []
    const labelMap: Record<string, string> = {
      hero: isAr ? 'الرئيسية' : 'Home',
      services: t.nav.services,
      websites: t.nav.websites || (isAr ? 'بناء المواقع' : 'Websites'),
      portfolio: t.nav.work,
      products: t.nav.products || (isAr ? 'المتجر' : 'Store'),
      academy: t.nav.academy,
      process: t.nav.process,
      contact: t.nav.contact,
    }

    const list: NavSection[] = []
    for (const key of sectionOrder) {
      if (hidden.has(key)) continue
      if (labelMap[key]) {
        list.push({ key, domId: getDomId(key), label: labelMap[key] })
      } else {
        const custom = customList.find((c) => c.id === key)
        if (custom) {
          list.push({ key, domId: custom.id, label: custom.title || (isAr ? 'قسم' : 'Section') })
        }
      }
    }
    return list
  }, [sectionOrder, hiddenSections, t, isAr])

  useEffect(() => {
    if (sections.length === 0) return

    const updateActive = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35
      let current = 0
      for (let i = 0; i < sections.length; i++) {
        const el = document.getElementById(sections[i].domId)
        if (el && el.offsetTop <= scrollPos) {
          current = i
        }
      }
      setActiveIndex(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [sections])

  if (sections.length < 2) return null

  const scrollToIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(sections.length - 1, index))
    const target = document.getElementById(sections[clamped].domId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const prevSection = activeIndex > 0 ? sections[activeIndex - 1] : null
  const nextSection = activeIndex < sections.length - 1 ? sections[activeIndex + 1] : null

  return (
    <aside
      aria-label={isAr ? 'التنقل بين الأقسام' : 'Section navigation'}
      className="fixed bottom-6 end-4 sm:end-6 z-40 flex flex-col items-center gap-2 p-2 rounded-2xl bg-white/90 dark:bg-[#111114]/90 backdrop-blur-xl border border-zinc-200 dark:border-white/15 shadow-xl dark:shadow-2xl"
    >
      <button
        type="button"
        onClick={() => scrollToIndex(activeIndex - 1)}
        disabled={!prevSection}
        title={
          prevSection
            ? `${isAr ? 'السابق:' : 'Previous:'} ${prevSection.label}`
            : isAr
              ? 'بداية الصفحة'
              : 'Top of page'
        }
        aria-label={isAr ? 'القسم السابق' : 'Previous section'}
        className="p-2 rounded-xl text-zinc-700 dark:text-zinc-200 hover:text-white hover:bg-[#FF6B00] disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer disabled:cursor-not-allowed"
      >
        <ChevronUp className="w-4 h-4" />
      </button>

      <div className="hidden sm:flex flex-col items-center gap-2 py-1">
        {sections.map((sec, idx) => {
          const isActive = idx === activeIndex
          return (
            <button
              key={sec.key}
              type="button"
              onClick={() => scrollToIndex(idx)}
              title={sec.label}
              aria-label={sec.label}
              className="group relative flex items-center justify-center w-5 h-5 cursor-pointer"
            >
              <span
                className={`block rounded-full transition-all duration-200 ${
                  isActive
                    ? 'w-2.5 h-2.5 bg-[#FF6B00] shadow-[0_0_10px_rgba(255,107,0,0.8)]'
                    : 'w-2 h-2 bg-zinc-400 dark:bg-zinc-600 group-hover:bg-zinc-700 dark:group-hover:bg-zinc-300'
                }`}
              />
              <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute end-8 whitespace-nowrap px-2.5 py-1 rounded-lg bg-zinc-900 dark:bg-[#09090B] border border-zinc-700 dark:border-white/15 text-[11px] font-semibold text-white shadow-xl">
                {sec.label}
              </span>
            </button>
          )
        })}
      </div>

      <span className="sm:hidden text-[10px] font-bold text-zinc-500 dark:text-zinc-400 px-1">
        {activeIndex + 1}/{sections.length}
      </span>

      <button
        type="button"
        onClick={() => scrollToIndex(activeIndex + 1)}
        disabled={!nextSection}
        title={
          nextSection
            ? `${isAr ? 'التالي:' : 'Next:'} ${nextSection.label}`
            : isAr
              ? 'نهاية الصفحة'
              : 'End of page'
        }
        aria-label={isAr ? 'القسم التالي' : 'Next section'}
        className="p-2 rounded-xl text-zinc-700 dark:text-zinc-200 hover:text-white hover:bg-[#FF6B00] disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer disabled:cursor-not-allowed"
      >
        <ChevronDown className="w-4 h-4" />
      </button>
    </aside>
  )
}
