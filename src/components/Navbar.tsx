import { useState, useEffect } from 'react'
import { Menu, X, Globe, ArrowUpRight, Sun, Moon } from 'lucide-react'
import { InstagramIcon } from './Icons'
import { MoonLogo } from './MoonLogo'
import { type Lang } from '../data/content'
import { useContent } from '../context/ContentContext'
import { useTheme } from '../context/ThemeContext'

interface NavbarProps {
  lang: Lang
  onToggleLang: () => void
  currentRoute?: 'home' | 'market' | 'websites'
  onNavigate?: (path: '/' | '/market' | '/websites', hash?: string) => void
}

export function Navbar({
  lang,
  onToggleLang,
  currentRoute = 'home',
  onNavigate,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { siteData } = useContent()
  const { theme, toggleTheme } = useTheme()
  const brand = siteData.brand
  const t = siteData.content[lang]
  const themeLabel =
    theme === 'dark'
      ? lang === 'ar'
        ? 'التبديل للوضع النهاري'
        : 'Switch to light mode'
      : lang === 'ar'
        ? 'التبديل للوضع الليلي'
        : 'Switch to dark mode'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const hidden = new Set(brand.hiddenSections ?? [])
  const links = [
    { key: 'services', href: '#services', label: t.nav.services, routePath: null as '/' | '/market' | '/websites' | null },
    {
      key: 'websites',
      href: '/websites',
      label: t.nav.websites || (lang === 'ar' ? 'معرض المواقع' : 'Websites'),
      routePath: '/websites' as const,
    },
    { key: 'portfolio', href: '#work', label: t.nav.work, routePath: null },
    {
      key: 'products',
      href: '/market',
      label: t.nav.products || (lang === 'ar' ? 'المتجر' : 'Store'),
      routePath: '/market' as const,
    },
    { key: 'academy', href: '#academy', label: t.nav.academy, routePath: null },
    { key: 'process', href: '#process', label: t.nav.process, routePath: null },
    { key: 'contact', href: '#contact', label: t.nav.contact, routePath: null },
  ].filter((link) => !hidden.has(link.key))

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    routePath?: '/' | '/market' | '/websites' | null
  ) => {
    if (!onNavigate) return
    if (routePath === '/market' || routePath === '/websites') {
      e.preventDefault()
      setMenuOpen(false)
      onNavigate(routePath)
      return
    }
    if (currentRoute !== 'home') {
      e.preventDefault()
      setMenuOpen(false)
      onNavigate('/', href)
    } else {
      setMenuOpen(false)
    }
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 dark:bg-[#09090B]/85 backdrop-blur-xl border-b border-zinc-200 dark:border-white/10 py-2.5 sm:py-3 shadow-sm dark:shadow-none'
          : 'bg-transparent py-3.5 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-3 sm:gap-4">
        <a
          href={currentRoute !== 'home' ? '/' : '#top'}
          onClick={(e) => handleLinkClick(e, '#top', null)}
          className="flex items-center gap-3 group"
        >
          <MoonLogo
            size={40}
            className="transition-transform duration-300 group-hover:scale-105 shadow-lg shadow-[#FF6B00]/20 rounded-full"
          />
          <div className="leading-tight">
            <span className="block text-base sm:text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
              {t.brandName}
            </span>
            <span className="block text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">
              {t.brandSub}
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((link) => {
            const isActive =
              (link.routePath === '/market' && currentRoute === 'market') ||
              (link.routePath === '/websites' && currentRoute === 'websites')
            return (
              <a
                key={link.key}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href, link.routePath)}
                className={`text-sm font-medium transition-colors relative after:absolute after:-bottom-1 after:start-0 after:h-[2px] after:bg-[#FF6B00] after:transition-all hover:after:w-full ${
                  isActive
                    ? 'text-zinc-950 dark:text-white after:w-full'
                    : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white after:w-0'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            title={themeLabel}
            aria-label={themeLabel}
            className="p-2 rounded-full text-zinc-700 dark:text-zinc-200 hover:text-[#FF6B00] dark:hover:text-[#FF8A33] bg-zinc-900/5 dark:bg-white/5 hover:bg-zinc-900/10 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#FF8A33]" />
            ) : (
              <Moon className="w-4 h-4 text-[#FF6B00]" />
            )}
          </button>

          <button
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold text-zinc-700 dark:text-zinc-200 bg-zinc-900/5 dark:bg-white/5 hover:bg-zinc-900/10 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 transition-colors cursor-pointer"
            aria-label="Toggle language"
          >
            <Globe className="w-3.5 h-3.5 text-[#FF6B00]" />
            <span>{lang === 'en' ? 'العربية' : 'EN'}</span>
          </button>

          <a
            href={brand.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white bg-zinc-900/5 dark:bg-white/5 hover:bg-zinc-900/10 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 transition-colors"
            aria-label="Moon Media Instagram"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact', null)}
            className="btn-shimmer inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#FF6B00] hover:bg-[#FF8A33] transition-all shadow-lg shadow-[#FF6B00]/25 hover:shadow-[#FF6B00]/40"
          >
            <span>{t.nav.cta}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            title={themeLabel}
            aria-label={themeLabel}
            className="p-2 rounded-full text-zinc-700 dark:text-zinc-200 bg-zinc-900/5 dark:bg-white/5 border border-zinc-200 dark:border-white/10 cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#FF8A33]" />
            ) : (
              <Moon className="w-4 h-4 text-[#FF6B00]" />
            )}
          </button>
          <button
            onClick={onToggleLang}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold text-zinc-700 dark:text-zinc-200 bg-zinc-900/5 dark:bg-white/5 border border-zinc-200 dark:border-white/10 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[#FF6B00]" />
            <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
          </button>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="p-2 rounded-xl text-zinc-700 dark:text-zinc-200 bg-zinc-900/5 dark:bg-white/5 border border-zinc-200 dark:border-white/10 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden mt-3 mx-5 rounded-2xl bg-white/95 dark:bg-[#111114]/95 backdrop-blur-xl border border-zinc-200 dark:border-white/10 p-5 shadow-2xl">
          <div className="flex flex-col gap-3">
            {links.map((link) => {
              const isActive =
                (link.routePath === '/market' && currentRoute === 'market') ||
                (link.routePath === '/websites' && currentRoute === 'websites')
              return (
                <a
                  key={link.key}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href, link.routePath)}
                  className={`py-2 text-base font-medium transition-colors ${
                    isActive
                      ? 'text-[#FF6B00]'
                      : 'text-zinc-800 dark:text-zinc-200 hover:text-[#FF6B00]'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
            <div className="pt-3 mt-2 border-t border-zinc-200 dark:border-white/10 flex items-center gap-3">
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact', null)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white bg-[#FF6B00] hover:bg-[#FF8A33]"
              >
                <span>{t.nav.cta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={brand.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl text-zinc-700 dark:text-zinc-200 bg-zinc-900/5 dark:bg-white/5 border border-zinc-200 dark:border-white/10"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
