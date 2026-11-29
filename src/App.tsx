import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { Portfolio } from './components/Portfolio'
import { Academy } from './components/Academy'
import { Process } from './components/Process'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { CustomSectionBlock } from './components/CustomSectionBlock'
import { AdminLogin } from './components/admin/AdminLogin'
import { AdminPage } from './components/admin/AdminPage'
import {
  ContentProvider,
  DEFAULT_SECTION_ORDER,
  useContent,
} from './context/ContentContext'
import { apiVerifySession, setAuthToken } from './lib/api'
import type { Lang } from './data/content'

function isAdminLocation(): boolean {
  return (
    window.location.pathname.startsWith('/admin') ||
    window.location.hash === '#admin'
  )
}

function AppShell() {
  const { siteData } = useContent()
  const [lang, setLang] = useState<Lang>('ar')
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(isAdminLocation)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  useEffect(() => {
    apiVerifySession().then(setIsAuthenticated)
  }, [])

  useEffect(() => {
    const syncRoute = () => setIsAdminRoute(isAdminLocation())
    window.addEventListener('popstate', syncRoute)
    window.addEventListener('hashchange', syncRoute)
    return () => {
      window.removeEventListener('popstate', syncRoute)
      window.removeEventListener('hashchange', syncRoute)
    }
  }, [])

  const navigateTo = (path: '/' | '/admin') => {
    window.history.pushState({}, '', path)
    setIsAdminRoute(path === '/admin')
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

  if (isAdminRoute) {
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

  const sectionOrder =
    siteData.brand.sectionOrder && siteData.brand.sectionOrder.length > 0
      ? siteData.brand.sectionOrder
      : [...DEFAULT_SECTION_ORDER]
  const hiddenSet = new Set(siteData.brand.hiddenSections ?? [])
  const customSections = siteData.content[lang].customSections ?? []

  const renderSection = (id: string) => {
    if (hiddenSet.has(id)) return null
    switch (id) {
      case 'hero':
        return <Hero key="hero" lang={lang} />
      case 'services':
        return <Services key="services" lang={lang} />
      case 'portfolio':
        return <Portfolio key="portfolio" lang={lang} />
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
    <div className="min-h-screen bg-[#09090B] text-zinc-100">
      <Navbar lang={lang} onToggleLang={toggleLang} />
      <main>{sectionOrder.map((id) => renderSection(id))}</main>
      <Footer lang={lang} onOpenAdmin={() => navigateTo('/admin')} />
    </div>
  )
}

export function App() {
  return (
    <ContentProvider>
      <AppShell />
    </ContentProvider>
  )
}

export default App
