import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { WebDevelopment } from './components/WebDevelopment'
import { WebsiteShowcase } from './components/WebsiteShowcase'
import { Portfolio } from './components/Portfolio'
import { Products } from './components/Products'
import { Academy } from './components/Academy'
import { Process } from './components/Process'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { CustomSectionBlock } from './components/CustomSectionBlock'
import { SectionNavigator } from './components/SectionNavigator'
import { AiChatWidget } from './components/AiChatWidget'
import { AdminLogin } from './components/admin/AdminLogin'
import { AdminPage } from './components/admin/AdminPage'
import {
  ContentProvider,
  DEFAULT_SECTION_ORDER,
  useContent,
} from './context/ContentContext'
import { ThemeProvider } from './context/ThemeContext'
import { apiVerifySession, setAuthToken } from './lib/api'
import type { Lang } from './data/content'

type AppRoute = 'home' | 'market' | 'websites' | 'admin'

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#FF6B00] via-[#FF8A33] to-amber-400 origin-left z-[60] pointer-events-none shadow-[0_0_12px_rgba(255,107,0,0.65)]"
    />
  )
}

function getRouteFromLocation(): AppRoute {
  const path = window.location.pathname
  const hash = window.location.hash
  if (path.startsWith('/admin') || hash === '#admin') {
    return 'admin'
  }
  if (
    path.startsWith('/websites') ||
    path.startsWith('/showcase') ||
    hash === '#websites-showcase'
  ) {
    return 'websites'
  }
  if (
    path.startsWith('/market') ||
    path.startsWith('/store') ||
    hash === '#market' ||
    hash === '#store' ||
    hash === '#products'
  ) {
    return 'market'
  }
  return 'home'
}

function AppShell() {
  const { siteData } = useContent()
  const [lang, setLang] = useState<Lang>('ar')
  const [route, setRoute] = useState<AppRoute>(getRouteFromLocation)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  useEffect(() => {
    apiVerifySession().then(setIsAuthenticated)
  }, [])

  useEffect(() => {
    const syncRoute = () => setRoute(getRouteFromLocation())
    window.addEventListener('popstate', syncRoute)
    window.addEventListener('hashchange', syncRoute)
    return () => {
      window.removeEventListener('popstate', syncRoute)
      window.removeEventListener('hashchange', syncRoute)
    }
  }, [])

  const navigateTo = (path: '/' | '/market' | '/websites' | '/admin', hash?: string) => {
    const targetUrl = hash ? `${path}${hash}` : path
    window.history.pushState({}, '', targetUrl)
    const nextRoute: AppRoute =
      path === '/admin'
        ? 'admin'
        : path === '/market'
          ? 'market'
          : path === '/websites'
            ? 'websites'
            : 'home'
    setRoute(nextRoute)

    if (nextRoute === 'home' && hash && hash !== '#top') {
      const targetId = hash.replace(/^#/, '')
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(targetId)
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
        }, 60)
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const openWebsiteShowcase = (siteId?: string) => {
    const targetUrl = siteId
      ? `/websites?site=${encodeURIComponent(siteId)}`
      : '/websites'
    window.history.pushState({}, '', targetUrl)
    setRoute('websites')
    window.dispatchEvent(new PopStateEvent('popstate'))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openStoreProduct = (productId: string) => {
    const targetUrl = productId
      ? `/market?product=${encodeURIComponent(productId)}`
      : '/market'
    window.history.pushState({}, '', targetUrl)
    setRoute('market')
    window.dispatchEvent(new PopStateEvent('popstate'))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))

  const handleAuthenticated = () => {
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setAuthToken(null)
    setIsAuthenticated(false)
  }

  if (route === 'admin') {
    if (!isAuthenticated) {
      return (
        <AdminLogin
          lang={lang}
          onToggleLang={toggleLang}
          onAuthenticated={handleAuthenticated}
          onBackToSite={() => navigateTo('/')}
        />
      )
    }

    return (
      <AdminPage
        uiLang={lang}
        onToggleUiLang={toggleLang}
        onBackToSite={() => navigateTo('/')}
        onLogout={handleLogout}
      />
    )
  }

  if (route === 'websites') {
    const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100 flex flex-col transition-colors duration-300">
        <ScrollProgressBar />
        <Navbar
          lang={lang}
          onToggleLang={toggleLang}
          currentRoute="websites"
          onNavigate={navigateTo}
        />
        <main className="flex-1 pt-12">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 -mb-16 relative z-10">
            <button
              type="button"
              onClick={() => navigateTo('/')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white bg-zinc-900/5 dark:bg-white/5 hover:bg-zinc-900/10 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 transition-colors cursor-pointer"
            >
              <BackIcon className="w-4 h-4 text-[#FF6B00]" />
              <span>{lang === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}</span>
            </button>
          </div>
          <WebsiteShowcase lang={lang} />
        </main>
        <Footer lang={lang} onOpenAdmin={() => navigateTo('/admin')} />
        <AiChatWidget lang={lang} onOpenStoreProduct={openStoreProduct} />
      </div>
    )
  }

  if (route === 'market') {
    const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100 flex flex-col transition-colors duration-300">
        <ScrollProgressBar />
        <Navbar
          lang={lang}
          onToggleLang={toggleLang}
          currentRoute="market"
          onNavigate={navigateTo}
        />
        <main className="flex-1 pt-12">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 -mb-16 relative z-10">
            <button
              type="button"
              onClick={() => navigateTo('/')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white bg-zinc-900/5 dark:bg-white/5 hover:bg-zinc-900/10 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 transition-colors cursor-pointer"
            >
              <BackIcon className="w-4 h-4 text-[#FF6B00]" />
              <span>{lang === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}</span>
            </button>
          </div>
          <Products lang={lang} />
        </main>
        <Footer lang={lang} onOpenAdmin={() => navigateTo('/admin')} />
        <AiChatWidget lang={lang} onOpenStoreProduct={openStoreProduct} />
      </div>
    )
  }

  const sectionOrder =
    siteData.brand.sectionOrder && siteData.brand.sectionOrder.length > 0
      ? siteData.brand.sectionOrder
      : [...DEFAULT_SECTION_ORDER]
  const hiddenSet = new Set([...(siteData.brand.hiddenSections ?? []), 'products'])
  const customSections = siteData.content[lang].customSections ?? []

  const renderSection = (id: string) => {
    if (hiddenSet.has(id)) return null
    switch (id) {
      case 'hero':
        return <Hero key="hero" lang={lang} />
      case 'services':
        return <Services key="services" lang={lang} />
      case 'websites':
        return (
          <WebDevelopment
            key="websites"
            lang={lang}
            onOpenShowcase={openWebsiteShowcase}
          />
        )
      case 'portfolio':
        return <Portfolio key="portfolio" lang={lang} />
      case 'products':
        return null
      case 'academy':
        return <Academy key="academy" lang={lang} />
      case 'process':
        return <Process key="process" lang={lang} />
      case 'contact':
        return <Contact key="contact" lang={lang} />
      default: {
        const custom = customSections.find((s) => s.id === id)
        return custom ? <CustomSectionBlock key={custom.id} section={custom} /> : null
      }
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      <ScrollProgressBar />
      <Navbar
        lang={lang}
        onToggleLang={toggleLang}
        currentRoute="home"
        onNavigate={navigateTo}
      />
      <main>{sectionOrder.map((id) => renderSection(id))}</main>
      <SectionNavigator
        lang={lang}
        sectionOrder={sectionOrder}
        hiddenSections={[...(siteData.brand.hiddenSections ?? []), 'products']}
      />
      <Footer lang={lang} onOpenAdmin={() => navigateTo('/admin')} />
      <AiChatWidget lang={lang} onOpenStoreProduct={openStoreProduct} />
    </div>
  )
}

export function App() {
  return (
    <ThemeProvider>
      <ContentProvider>
        <AppShell />
      </ContentProvider>
    </ThemeProvider>
  )
}

export default App
