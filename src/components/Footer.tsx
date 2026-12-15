import { Phone, Globe, MapPin, ShieldCheck } from 'lucide-react'
import { InstagramIcon } from './Icons'
import { MoonLogo } from './MoonLogo'
import { type Lang } from '../data/content'
import { useContent } from '../context/ContentContext'

interface FooterProps {
  lang: Lang
  onOpenAdmin?: () => void
}

export function Footer({ lang, onOpenAdmin }: FooterProps) {
  const { siteData } = useContent()
  const brand = siteData.brand
  const t = siteData.content[lang]

  return (
    <footer className="border-t border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-[#070709] py-8 sm:py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
        <div className="flex items-center gap-3">
          <MoonLogo size={36} />
          <div>
            <div className="text-base font-bold text-zinc-900 dark:text-white">{t.brandName}</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">{t.footer.tagline}</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={brand.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-full bg-white dark:bg-white/5 hover:bg-[#FF6B00] text-zinc-600 dark:text-zinc-300 hover:text-white border border-zinc-200 dark:border-white/10 transition-colors"
            aria-label="Instagram"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>
          <a
            href={brand.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-full bg-white dark:bg-white/5 hover:bg-[#FF6B00] text-zinc-600 dark:text-zinc-300 hover:text-white border border-zinc-200 dark:border-white/10 transition-colors"
            aria-label="WhatsApp"
          >
            <Phone className="w-4 h-4" />
          </a>
          <a
            href={brand.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-full bg-white dark:bg-white/5 hover:bg-[#FF6B00] text-zinc-600 dark:text-zinc-300 hover:text-white border border-zinc-200 dark:border-white/10 transition-colors"
            aria-label="Google Maps Location"
          >
            <MapPin className="w-4 h-4" />
          </a>
          <a
            href={brand.websiteUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-full bg-white dark:bg-white/5 hover:bg-[#FF6B00] text-zinc-600 dark:text-zinc-300 hover:text-white border border-zinc-200 dark:border-white/10 transition-colors"
            aria-label="Website"
          >
            <Globe className="w-4 h-4" />
          </a>
          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white dark:bg-white/5 hover:bg-[#FF6B00] text-zinc-600 dark:text-zinc-400 hover:text-white border border-zinc-200 dark:border-white/10 transition-colors text-xs font-medium cursor-pointer"
              aria-label="Admin Panel"
              title={lang === 'ar' ? 'لوحة التحكم' : 'Admin Panel'}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'الإدارة' : 'Admin'}</span>
            </button>
          )}
        </div>

        <p className="text-xs text-zinc-500">
          © {new Date().getFullYear()} {t.footer.rights}
        </p>
      </div>
    </footer>
  )
}
