import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import { BRAND, CONTENT, type Lang, type PortfolioItem } from '../data/content'
import { apiFetchContent, apiResetContent, apiSaveContent } from '../lib/api'

export const DEFAULT_SECTION_ORDER = [
  'hero',
  'services',
  'portfolio',
  'academy',
  'process',
  'contact',
] as const

export interface CustomSection {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  body: string
  image: string
  ctaText: string
  ctaUrl: string
  layout: 'image-right' | 'image-left' | 'text-only' | 'banner'
}

export interface BrandData {
  handle: string
  instagramUrl: string
  websiteUrl: string
  phoneDisplay: string
  phoneRaw: string
  whatsappUrl: string
  mapsUrl: string
  sectionOrder?: string[]
  hiddenSections?: string[]
}

export interface HeroStat {
  value: string
  label: string
}

export interface ServiceItem {
  id: string
  title: string
  description: string
  tags: string[]
  featured: boolean
}

export interface AcademyHighlight {
  label: string
  value: string
}

export interface AcademyTrack {
  title: string
  desc: string
}

export interface ProcessStep {
  num: string
  title: string
  desc: string
}

export interface LangContent {
  brandName: string
  brandSub: string
  nav: {
    services: string
    work: string
    academy: string
    process: string
    contact: string
    cta: string
  }
  hero: {
    badge: string
    headlineTop: string
    headlineAccent: string
    subheadline: string
    primaryCta: string
    secondaryCta: string
    reelLabel: string
    reelMeta: string
    stats: HeroStat[]
  }
  services: {
    eyebrow: string
    title: string
    subtitle: string
    items: ServiceItem[]
  }
  portfolio: {
    eyebrow: string
    title: string
    subtitle: string
    viewAll: string
    viewSample: string
    modal: {
      deliverablesLabel: string
      specsLabel: string
      watchInstagram: string
      bookSimilar: string
      sampleFrames: string
    }
    categories: { id: string; label: string }[]
    items: PortfolioItem[]
  }
  academy: {
    eyebrow: string
    title: string
    subtitle: string
    featuredBadge: string
    featuredTitle: string
    featuredDesc: string
    highlights: AcademyHighlight[]
    otherTracks: AcademyTrack[]
    cta: string
  }
  process: {
    eyebrow: string
    title: string
    steps: ProcessStep[]
  }
  contact: {
    eyebrow: string
    title: string
    subtitle: string
    locationLabel: string
    locationValue: string
    whatsappLabel: string
    instagramLabel: string
    form: {
      name: string
      namePlaceholder: string
      service: string
      servicesList: string[]
      details: string
      detailsPlaceholder: string
      submit: string
      note: string
    }
  }
  footer: {
    tagline: string
    rights: string
  }
  customSections?: CustomSection[]
}

export interface SiteData {
  brand: BrandData
  content: Record<Lang, LangContent>
}

export function getDefaultSiteData(): SiteData {
  const cloned = JSON.parse(
    JSON.stringify({
      brand: {
        ...BRAND,
        sectionOrder: [...DEFAULT_SECTION_ORDER],
        hiddenSections: [],
      },
      content: {
        en: { ...CONTENT.en, customSections: [] },
        ar: { ...CONTENT.ar, customSections: [] },
      },
    })
  ) as SiteData
  return cloned
}

function mergeWithDefaults(parsed: Partial<SiteData> | null | undefined): SiteData {
  const defaults = getDefaultSiteData()
  if (!parsed) return defaults
  const mergedBrand: BrandData = {
    ...defaults.brand,
    ...(parsed.brand ?? {}),
    sectionOrder:
      Array.isArray(parsed.brand?.sectionOrder) && parsed.brand.sectionOrder.length > 0
        ? parsed.brand.sectionOrder
        : [...DEFAULT_SECTION_ORDER],
    hiddenSections: Array.isArray(parsed.brand?.hiddenSections)
      ? parsed.brand.hiddenSections
      : [],
  }
  return {
    brand: mergedBrand,
    content: {
      en: {
        ...defaults.content.en,
        ...(parsed.content?.en ?? {}),
        customSections: Array.isArray(parsed.content?.en?.customSections)
          ? parsed.content.en.customSections
          : [],
      },
      ar: {
        ...defaults.content.ar,
        ...(parsed.content?.ar ?? {}),
        customSections: Array.isArray(parsed.content?.ar?.customSections)
          ? parsed.content.ar.customSections
          : [],
      },
    },
  }
}

interface ContentContextValue {
  siteData: SiteData
  hasCustomChanges: boolean
  backendConnected: boolean
  updatedAt: string | null
  saveSiteData: (next: SiteData) => Promise<void>
  resetToDefaults: () => Promise<void>
}

const ContentContext = createContext<ContentContextValue | null>(null)

export function ContentProvider({ children }: { children: ReactNode }) {
  const [siteData, setSiteData] = useState<SiteData>(() => getDefaultSiteData())
  const [hasCustomChanges, setHasCustomChanges] = useState<boolean>(false)
  const [backendConnected, setBackendConnected] = useState<boolean>(false)
  const [updatedAt, setUpdatedAt] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    apiFetchContent()
      .then((res) => {
        if (cancelled) return
        setBackendConnected(true)
        if (res.hasCustomContent && res.data) {
          setSiteData(mergeWithDefaults(res.data))
          setHasCustomChanges(true)
          setUpdatedAt(res.updatedAt)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setBackendConnected(false)
        }
      })
    return () => {
      cancelled = true
    }
  }, [])

  const saveSiteData = async (next: SiteData) => {
    const res = await apiSaveContent(next)
    setSiteData(next)
    setHasCustomChanges(true)
    setBackendConnected(true)
    setUpdatedAt(res.updatedAt)
  }

  const resetToDefaults = async () => {
    await apiResetContent()
    const defaults = getDefaultSiteData()
    setSiteData(defaults)
    setHasCustomChanges(false)
    setUpdatedAt(null)
  }

  return (
    <ContentContext.Provider
      value={{
        siteData,
        hasCustomChanges,
        backendConnected,
        updatedAt,
        saveSiteData,
        resetToDefaults,
      }}
    >
      {children}
    </ContentContext.Provider>
  )
}

export function useContent() {
  const ctx = useContext(ContentContext)
  if (!ctx) {
    throw new Error('useContent must be used inside ContentProvider')
  }
  return ctx
}
