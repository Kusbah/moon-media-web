import { Link2 } from 'lucide-react'
import { AdminSelect } from './AdminSelect'
import type { CustomSection } from '../../context/ContentContext'

interface SectionLinkInputProps {
  value: string
  onChange: (next: string) => void
  isAr: boolean
  customSections?: CustomSection[]
  label?: string
  placeholder?: string
  allowEmpty?: boolean
}

export function SectionLinkInput({
  value,
  onChange,
  isAr,
  customSections = [],
  label,
  placeholder,
  allowEmpty = true,
}: SectionLinkInputProps) {
  const sectionOptions = [
    ...(allowEmpty ? [{ value: '', label: isAr ? '— بدون توجيه —' : '— No link —' }] : []),
    { value: '#top', label: isAr ? 'القسم الرئيسي (#top)' : 'Hero Section (#top)' },
    { value: '#services', label: isAr ? 'الخدمات (#services)' : 'Services (#services)' },
    { value: '#work', label: isAr ? 'معرض الأعمال (#work)' : 'Portfolio (#work)' },
    { value: '#products', label: isAr ? 'المتجر والمنتجات (#products)' : 'Store / Products (#products)' },
    { value: '#academy', label: isAr ? 'الأكاديمية والدورات (#academy)' : 'Academy (#academy)' },
    { value: '#process', label: isAr ? 'آلية العمل (#process)' : 'Process (#process)' },
    { value: '#contact', label: isAr ? 'تواصل معنا (#contact)' : 'Contact (#contact)' },
    ...customSections.map((cs) => ({
      value: `#${cs.id}`,
      label: `${cs.title || cs.id} (#${cs.id})`,
    })),
    { value: '__custom__', label: isAr ? 'رابط خارجي مخصص (URL)' : 'Custom External URL' },
  ]

  const isPreset = sectionOptions.some((o) => o.value !== '__custom__' && o.value === value)
  const selectValue = isPreset ? value : '__custom__'

  return (
    <div className="space-y-2">
      {label && (
        <label className="flex items-center gap-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
          <Link2 className="w-3.5 h-3.5 text-[#FF6B00]" />
          <span>{label}</span>
        </label>
      )}
      <div className="grid sm:grid-cols-2 gap-2">
        <AdminSelect
          value={selectValue}
          onChange={(val) => {
            if (val === '__custom__') {
              if (isPreset) onChange('https://')
            } else {
              onChange(val)
            }
          }}
          options={sectionOptions}
        />
        <input
          type="text"
          dir="ltr"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder || '#products or https://...'}
          className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 focus:border-[#FF6B00] focus:outline-none text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 transition-colors"
        />
      </div>
    </div>
  )
}
