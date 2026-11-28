import { Phone, Globe, MapPin } from 'lucide-react'
import { InstagramIcon } from './Icons'
import { MoonLogo } from './MoonLogo'
import { BRAND, CONTENT, type Lang } from '../data/content'

interface FooterProps {
  lang: Lang
}

export function Footer({ lang }: FooterProps) {
  const t = CONTENT[lang]

  return (
    <footer className="border-t border-white/10 bg-[#070709] py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <MoonLogo size={36} />
          <div>
            <div className="text-base font-bold text-white">{t.brandName}</div>
            <div className="text-xs text-zinc-400">{t.footer.tagline}</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-full bg-white/5 hover:bg-[#FF6B00] text-zinc-300 hover:text-white border border-white/10 transition-colors"
            aria-label="Instagram"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-full bg-white/5 hover:bg-[#FF6B00] text-zinc-300 hover:text-white border border-white/10 transition-colors"
            aria-label="WhatsApp"
          >
            <Phone className="w-4 h-4" />
          </a>
          <a
            href={BRAND.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-full bg-white/5 hover:bg-[#FF6B00] text-zinc-300 hover:text-white border border-white/10 transition-colors"
            aria-label="Google Maps Location"
          >
            <MapPin className="w-4 h-4" />
          </a>
          <a
            href={BRAND.websiteUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-full bg-white/5 hover:bg-[#FF6B00] text-zinc-300 hover:text-white border border-white/10 transition-colors"
            aria-label="Website"
          >
            <Globe className="w-4 h-4" />
          </a>
        </div>

        <p className="text-xs text-zinc-500">
          © {new Date().getFullYear()} {t.footer.rights}
        </p>
      </div>
    </footer>
  )
}
