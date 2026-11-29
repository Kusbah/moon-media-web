import { useState, useEffect } from 'react'
import { Menu, X, Globe, ArrowUpRight } from 'lucide-react'
import { InstagramIcon } from './Icons'
import { MoonLogo } from './MoonLogo'
import { type Lang } from '../data/content'
import { useContent } from '../context/ContentContext'

interface NavbarProps {
  lang: Lang
  onToggleLang: () => void
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { siteData } = useContent()
  const brand = siteData.brand
  const t = siteData.content[lang]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#services', label: t.nav.services },
    { href: '#work', label: t.nav.work },
    { href: '#academy', label: t.nav.academy },
    { href: '#process', label: t.nav.process },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#09090B]/85 backdrop-blur-xl border-b border-white/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 group">
          <MoonLogo
            size={40}
            className="transition-transform duration-300 group-hover:scale-105 shadow-lg shadow-[#FF6B00]/20 rounded-full"
          />
          <div className="leading-tight">
            <span className="block text-base sm:text-lg font-bold tracking-tight text-white">
              {t.brandName}
            </span>
            <span className="block text-[11px] text-zinc-400 font-medium">
              {t.brandSub}
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-300 hover:text-white transition-colors relative after:absolute after:-bottom-1 after:start-0 after:h-[2px] after:w-0 after:bg-[#FF6B00] after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold text-zinc-200 bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
            aria-label="Toggle language"
          >
            <Globe className="w-3.5 h-3.5 text-[#FF6B00]" />
            <span>{lang === 'en' ? 'العربية' : 'EN'}</span>
          </button>

          <a
            href={brand.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
            aria-label="Moon Media Instagram"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#FF6B00] hover:bg-[#FF8A33] transition-all shadow-lg shadow-[#FF6B00]/25 hover:shadow-[#FF6B00]/40"
          >
            <span>{t.nav.cta}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={onToggleLang}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold text-zinc-200 bg-white/5 border border-white/10 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[#FF6B00]" />
            <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
          </button>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="p-2 rounded-xl text-zinc-200 bg-white/5 border border-white/10 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden mt-3 mx-5 rounded-2xl bg-[#111114]/95 backdrop-blur-xl border border-white/10 p-5 shadow-2xl">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-2 text-base font-medium text-zinc-200 hover:text-[#FF6B00] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-white/10 flex items-center gap-3">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white bg-[#FF6B00] hover:bg-[#FF8A33]"
              >
                <span>{t.nav.cta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={brand.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl text-zinc-200 bg-white/5 border border-white/10"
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
