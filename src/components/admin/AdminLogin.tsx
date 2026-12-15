import { useState, type FormEvent } from 'react'
import { Lock, ArrowLeft, Globe, ShieldCheck, AlertCircle, Loader2, Sun, Moon } from 'lucide-react'
import { MoonLogo } from '../MoonLogo'
import { apiLogin } from '../../lib/api'
import { useTheme } from '../../context/ThemeContext'
import type { Lang } from '../../data/content'

interface AdminLoginProps {
  lang: Lang
  onToggleLang: () => void
  onAuthenticated: () => void
  onBackToSite: () => void
}

export function AdminLogin({
  lang,
  onToggleLang,
  onAuthenticated,
  onBackToSite,
}: AdminLoginProps) {
  const [passcode, setPasscode] = useState('')
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const { theme, toggleTheme } = useTheme()

  const isAr = lang === 'ar'

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setErrorMsg(null)
    try {
      await apiLogin(passcode)
      onAuthenticated()
    } catch {
      setErrorMsg(
        isAr
          ? 'رمز الدخول غير صحيح أو الخادم غير متصل.'
          : 'Incorrect passcode or backend API is offline.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100 flex flex-col items-center justify-center p-5 relative overflow-hidden transition-colors duration-300">
      <div className="absolute -top-32 start-1/2 -translate-x-1/2 w-[520px] h-[520px] orange-glow opacity-50 pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <div className="flex items-center justify-between mb-6">
          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            <span>{isAr ? 'العودة للموقع' : 'Back to Website'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-full text-zinc-700 dark:text-zinc-200 bg-white dark:bg-white/5 hover:bg-zinc-100 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-3.5 h-3.5 text-[#FF8A33]" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-[#FF6B00]" />
              )}
            </button>
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-zinc-700 dark:text-zinc-200 bg-white dark:bg-white/5 hover:bg-zinc-100 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>{isAr ? 'EN' : 'العربية'}</span>
            </button>
          </div>
        </div>

        <div className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 p-7 sm:p-9 shadow-xl dark:shadow-2xl">
          <div className="flex flex-col items-center text-center mb-7">
            <MoonLogo size={52} className="mb-4 shadow-lg shadow-[#FF6B00]/25 rounded-full" />
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF6B00]/15 text-[#E05D00] dark:text-[#FF8A33] text-xs font-bold mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{isAr ? 'لوحة إدارة المحتوى' : 'Content Admin Panel'}</span>
            </div>
            <h1 className="text-2xl font-extrabold text-zinc-950 dark:text-white">
              {isAr ? 'تسجيل دخول الإدارة' : 'Admin Sign In'}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1.5">
              {isAr
                ? 'أدخل رمز الدخول لتعديل محتوى موقع مون ميديا (NestJS + PostgreSQL).'
                : 'Enter your admin passcode to manage Moon Media content (NestJS + PostgreSQL).'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                {isAr ? 'رمز الدخول' : 'Passcode'}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-zinc-400 dark:text-zinc-500 absolute top-1/2 -translate-y-1/2 start-3.5" />
                <input
                  type="password"
                  required
                  autoFocus
                  value={passcode}
                  onChange={(e) => {
                    setPasscode(e.target.value)
                    if (errorMsg) setErrorMsg(null)
                  }}
                  placeholder={isAr ? 'أدخل رمز الدخول...' : 'Enter passcode...'}
                  className={`w-full ps-10 pe-4 py-3.5 rounded-xl bg-zinc-50 dark:bg-[#09090B] border text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none transition-colors ${
                    errorMsg
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-zinc-200 dark:border-white/10 focus:border-[#FF6B00]'
                  }`}
                />
              </div>
              {errorMsg && (
                <div className="flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400 mt-2">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-xl text-sm font-bold text-white bg-[#FF6B00] hover:bg-[#FF8A33] disabled:opacity-60 transition-all shadow-lg shadow-[#FF6B00]/25 cursor-pointer inline-flex items-center justify-center gap-2"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{isAr ? 'دخول للوحة التحكم' : 'Unlock Admin Panel'}</span>
            </button>
          </form>

          <p className="text-[11px] text-zinc-500 text-center mt-5">
            {isAr ? (
              <>
                الرمز الافتراضي المحلي: <code className="text-zinc-700 dark:text-zinc-300 font-mono">moon2026</code>
              </>
            ) : (
              <>
                Default local passcode: <code className="text-zinc-700 dark:text-zinc-300 font-mono">moon2026</code>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  )
}
