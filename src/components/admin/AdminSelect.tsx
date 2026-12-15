import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Check } from 'lucide-react'

export interface SelectOption<T extends string = string> {
  value: T
  label: string
  dotClass?: string
}

interface AdminSelectProps<T extends string = string> {
  value: T
  options: SelectOption<T>[]
  onChange: (value: T) => void
  className?: string
  compact?: boolean
}

export function AdminSelect<T extends string = string>({
  value,
  options,
  onChange,
  className = '',
  compact = false,
}: AdminSelectProps<T>) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const selected = options.find((o) => o.value === value) ?? options[0]

  useEffect(() => {
    if (!open) return
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`w-full flex items-center justify-between gap-2.5 rounded-xl bg-zinc-50 dark:bg-[#09090B] border text-zinc-900 dark:text-white select-none cursor-pointer transition-all ${
          compact ? 'px-3 py-2 text-xs font-semibold' : 'px-3.5 py-2.5 text-sm font-medium'
        } ${
          open
            ? 'border-[#FF6B00] ring-2 ring-[#FF6B00]/20'
            : 'border-zinc-200 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/25'
        }`}
      >
        <span className="flex items-center gap-2 truncate">
          {selected?.dotClass && (
            <span className={`w-2 h-2 rounded-full shrink-0 ${selected.dotClass}`} />
          )}
          <span className="truncate">{selected?.label}</span>
        </span>
        <ChevronDown
          className={`w-4 h-4 text-zinc-500 dark:text-zinc-400 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#FF6B00]' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute z-40 mt-2 min-w-full w-max max-w-[min(20rem,90vw)] rounded-2xl bg-white dark:bg-[#141418] border border-zinc-200 dark:border-white/15 p-1.5 shadow-xl shadow-zinc-300/60 dark:shadow-2xl dark:shadow-black/80 backdrop-blur-xl"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value)
                    setOpen(false)
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-start select-none cursor-pointer transition-colors ${
                    compact ? 'text-xs' : 'text-sm'
                  } ${
                    isSelected
                      ? 'bg-[#FF6B00]/15 text-[#E05D00] dark:text-[#FF8A33] font-bold'
                      : 'text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/5 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    {opt.dotClass && (
                      <span className={`w-2 h-2 rounded-full shrink-0 ${opt.dotClass}`} />
                    )}
                    <span className="truncate">{opt.label}</span>
                  </span>
                  {isSelected && <Check className="w-4 h-4 text-[#FF6B00] shrink-0" />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
