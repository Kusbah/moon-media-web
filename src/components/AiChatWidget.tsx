import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Bot,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Send,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react'
import { useContent } from '../context/ContentContext'
import type { Lang } from '../data/content'
import {
  apiWebsiteChat,
  type RecommendedStoreProduct,
  type WebChatMessage,
} from '../lib/api'

interface AiChatWidgetProps {
  lang: Lang
  onOpenStoreProduct?: (productId: string) => void
}

interface UiChatMessage extends WebChatMessage {
  id: string
  registered?: boolean
  recommendedProducts?: RecommendedStoreProduct[]
  isError?: boolean
}

const STORAGE_KEY = 'moon_media_web_chat_history'

const QUICK_PROMPTS: Record<Lang, string[]> = {
  ar: [
    'أريد استشارة لشراء كاميرا ومعدات تصوير 📷',
    'أفضل معدات لتصوير ريلز ويوتيوب بميزانية متوسطة',
    'ما العدسة والإضاءة الأنسب لتصوير المنتجات؟',
    'ما هي خدمات ودورات مون ميديا؟',
  ],
  en: [
    'I need a camera & gear buying consultation 📷',
    'Best mid-budget setup for Reels & YouTube',
    'Best lens & lighting for product photography?',
    'Moon Media services & Academy courses',
  ],
}

export function AiChatWidget({ lang, onOpenStoreProduct }: AiChatWidgetProps) {
  const { siteData } = useContent()
  const isAr = lang === 'ar'
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [messages, setMessages] = useState<UiChatMessage[]>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) return parsed
      }
    } catch {
      // ignore storage errors
    }
    return []
  })

  const scrollRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)))
    } catch {
      // ignore storage errors
    }
  }, [messages])

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => {
        if (scrollRef.current) {
          scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
        inputRef.current?.focus()
      })
    }
  }, [isOpen, messages, isLoading])

  const whatsappHref =
    siteData.brand.whatsappUrl || 'https://wa.me/972594666880'

  const handleSend = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim()
    if (!text || isLoading) return

    const userMsg: UiChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
    }

    const historyForApi: WebChatMessage[] = messages
      .filter((m) => !m.isError)
      .slice(-10)
      .map((m) => ({ role: m.role, content: m.content }))

    setMessages((prev) => [...prev, userMsg])
    if (!overrideText) setInput('')
    setIsLoading(true)

    try {
      const res = await apiWebsiteChat({
        message: text,
        history: historyForApi,
        lang,
      })

      const botMsg: UiChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: res.reply,
        registered: res.registered,
        recommendedProducts: res.recommendedProducts,
      }
      setMessages((prev) => [...prev, botMsg])
    } catch (err: any) {
      const fallbackText =
        err?.message ||
        (isAr
          ? 'عذراً، حدث خطأ مؤقت في الاتصال بالمساعد الذكي. يمكنك المحاولة مجدداً أو التواصل معنا عبر واتساب.'
          : 'Sorry, the AI assistant is temporarily unavailable. Please try again or reach us on WhatsApp.')
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          content: fallbackText,
          isError: true,
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleClear = () => {
    setMessages([])
    try {
      sessionStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
  }

  const handleStoreLinkClick = (url: string) => {
    const match = url.match(/[?&]product=([^&#]+)/)
    if (match && onOpenStoreProduct) {
      onOpenStoreProduct(decodeURIComponent(match[1]))
      setIsOpen(false)
      return
    }
    if (url === '/market' && onOpenStoreProduct) {
      onOpenStoreProduct('')
      setIsOpen(false)
      return
    }
    window.location.href = url
  }

  const renderInlineFormatting = (line: string, keyPrefix: string): ReactNode[] => {
    const tokenRegex =
      /\*\*([^*]+)\*\*|\[([^\]]+)\]\((\/market[^\s)]*)\)|(\/market\?product=[A-Za-z0-9_-]+)/g
    const parts: ReactNode[] = []
    let lastIndex = 0
    let match: RegExpExecArray | null
    let idx = 0

    while ((match = tokenRegex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        parts.push(line.slice(lastIndex, match.index).replace(/\*\*/g, ''))
      }
      if (match[1]) {
        parts.push(
          <strong key={`${keyPrefix}-b-${idx++}`} className="font-bold text-zinc-950 dark:text-white">
            {match[1]}
          </strong>
        )
      } else {
        const label = match[2] || (isAr ? 'عرض المنتج في المتجر' : 'View in Moon Store')
        const url = match[3] || match[4]
        parts.push(
          <a
            key={`${keyPrefix}-l-${idx++}`}
            href={url}
            onClick={(e) => {
              e.preventDefault()
              handleStoreLinkClick(url)
            }}
            className="inline-flex items-center gap-1 text-[#FF8A33] hover:text-[#FFA35C] underline underline-offset-2 font-semibold"
          >
            <span>{label}</span>
            <ExternalLink className="w-3 h-3 inline shrink-0" />
          </a>
        )
      }
      lastIndex = match.index + match[0].length
    }

    if (lastIndex < line.length) {
      parts.push(line.slice(lastIndex).replace(/\*\*/g, ''))
    }
    return parts
  }

  const renderMessageText = (text: string): ReactNode => {
    const lines = text.split('\n')
    return (
      <div className="space-y-1.5">
        {lines.map((rawLine, i) => {
          const trimmed = rawLine.trim()
          if (!trimmed) return <div key={`sp-${i}`} className="h-1" />
          const bulletMatch = trimmed.match(/^[*•-]\s+(.*)$/)
          if (bulletMatch) {
            return (
              <div key={`ln-${i}`} className="flex items-start gap-2">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#FF6B00] shrink-0" />
                <span className="flex-1">
                  {renderInlineFormatting(bulletMatch[1], `ln-${i}`)}
                </span>
              </div>
            )
          }
          return <div key={`ln-${i}`}>{renderInlineFormatting(rawLine, `ln-${i}`)}</div>
        })}
      </div>
    )
  }

  const welcomeMessage = isAr
    ? 'أهلاً بك في مون ميديا! أنا مساعدك الذكي ومستشار معدات التصوير — استشرني حول الكاميرات، العدسات، الإضاءة والصوت الأنسب لميزانيتك، أو اسألني عن خدماتنا ودورات الأكاديمية.'
    : "Welcome to Moon Media! I'm your AI Assistant & Camera Gear Consultant — ask me what cameras, lenses, lighting, or audio gear to buy for your budget, or inquire about our services and Academy courses."

  return (
    <div className="fixed bottom-6 start-4 sm:start-6 z-50 flex flex-col items-start">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            aria-label={isAr ? 'المساعد الذكي لمون ميديا' : 'Moon Media AI Assistant'}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[420px] h-[580px] max-h-[calc(100vh-7.5rem)] rounded-3xl bg-white/95 dark:bg-[#111114]/95 backdrop-blur-2xl border border-zinc-200 dark:border-white/15 shadow-2xl dark:shadow-[0_24px_80px_rgba(0,0,0,0.75)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3.5 bg-gradient-to-r from-[#FF6B00]/15 via-zinc-50 to-white dark:from-[#FF6B00]/20 dark:via-[#18181D] dark:to-[#111114] border-b border-zinc-200 dark:border-white/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-10 h-10 rounded-2xl bg-[#FF6B00] text-white flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(255,107,0,0.45)]">
                  <Bot className="w-5 h-5" />
                  <span className="absolute -bottom-0.5 -end-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white dark:border-[#111114]" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h2 className="text-sm font-bold text-zinc-900 dark:text-white truncate">
                      {isAr ? 'مساعد مون ميديا الذكي' : 'Moon Media AI'}
                    </h2>
                    <Sparkles className="w-3.5 h-3.5 text-[#FF6B00] shrink-0" />
                  </div>
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400/90 font-medium truncate">
                    {isAr
                      ? 'متصل الآن · مستشار كاميرات ومعدات تصوير'
                      : 'Online · Camera & Gear Consultant'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClear}
                    title={isAr ? 'مسح المحادثة' : 'Clear chat'}
                    aria-label={isAr ? 'مسح المحادثة' : 'Clear chat'}
                    className="p-2 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title={isAr ? 'إغلاق' : 'Close'}
                  aria-label={isAr ? 'إغلاق' : 'Close'}
                  className="p-2 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-3.5 scroll-smooth"
            >
              {/* Welcome bubble */}
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-xl bg-[#FF6B00]/15 border border-[#FF6B00]/30 text-[#FF6B00] flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="max-w-[85%] rounded-2xl rounded-ts-sm bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200 dark:border-white/10 px-3.5 py-2.5 text-sm text-zinc-800 dark:text-zinc-100 leading-relaxed">
                  {welcomeMessage}
                </div>
              </div>

              {/* Quick prompts when chat is empty */}
              {messages.length === 0 && (
                <div className="ps-9 flex flex-wrap gap-2 pt-1">
                  {QUICK_PROMPTS[lang].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => handleSend(prompt)}
                      className="text-xs px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-white/[0.05] hover:bg-[#FF6B00]/15 dark:hover:bg-[#FF6B00]/20 text-zinc-700 dark:text-zinc-200 hover:text-[#E05D00] dark:hover:text-white border border-zinc-200 dark:border-white/10 hover:border-[#FF6B00]/50 transition-colors cursor-pointer text-start"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {/* Conversation turns */}
              {messages.map((msg) => {
                const isUser = msg.role === 'user'
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    {!isUser && (
                      <div className="w-7 h-7 rounded-xl bg-[#FF6B00]/15 border border-[#FF6B00]/30 text-[#FF6B00] flex items-center justify-center shrink-0 mt-0.5">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}
                    <div
                      className={`max-w-[84%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words ${
                        isUser
                          ? 'bg-[#FF6B00] text-white rounded-te-sm shadow-[0_6px_20px_rgba(255,107,0,0.28)]'
                          : msg.isError
                            ? 'bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-200 rounded-ts-sm'
                            : 'bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200 dark:border-white/10 text-zinc-800 dark:text-zinc-100 rounded-ts-sm'
                      }`}
                    >
                      {isUser ? msg.content : renderMessageText(msg.content)}
                      {!isUser &&
                        msg.recommendedProducts &&
                        msg.recommendedProducts.length > 0 && (
                          <div className="mt-3 pt-2.5 border-t border-zinc-200 dark:border-white/10 space-y-2">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#E05D00] dark:text-[#FF8A33]">
                              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                              <span>
                                {isAr
                                  ? 'متوفر في متجر مون ميديا:'
                                  : 'Available in Moon Store:'}
                              </span>
                            </div>
                            {msg.recommendedProducts.map((prod) => (
                              <a
                                key={prod.id}
                                href={prod.url}
                                onClick={(e) => {
                                  e.preventDefault()
                                  handleStoreLinkClick(prod.url)
                                }}
                                className="block rounded-xl bg-white dark:bg-[#09090B]/80 hover:bg-[#FF6B00]/10 dark:hover:bg-[#FF6B00]/15 border border-zinc-200 dark:border-white/10 hover:border-[#FF6B00]/50 px-3 py-2 transition-colors group"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-xs font-bold text-zinc-900 dark:text-white group-hover:text-[#FF6B00] dark:group-hover:text-[#FF8A33] transition-colors line-clamp-1">
                                    {prod.name}
                                  </span>
                                  <span className="text-xs font-extrabold text-[#FF6B00] shrink-0">
                                    {prod.price} {prod.currency}
                                  </span>
                                </div>
                                <div className="mt-1 flex items-center justify-between gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
                                  <span className="truncate">{prod.specs}</span>
                                  <span className="inline-flex items-center gap-1 text-[#E05D00] dark:text-[#FF8A33] font-semibold shrink-0">
                                    <span>{isAr ? 'عرض' : 'View'}</span>
                                    <ExternalLink className="w-3 h-3" />
                                  </span>
                                </div>
                              </a>
                            ))}
                            <a
                              href="/market"
                              onClick={(e) => {
                                e.preventDefault()
                                handleStoreLinkClick('/market')
                              }}
                              className="flex items-center justify-center gap-1.5 rounded-xl bg-[#FF6B00]/15 hover:bg-[#FF6B00]/25 border border-[#FF6B00]/40 px-3 py-1.5 text-xs font-bold text-[#E05D00] dark:text-[#FF8A33] hover:text-[#FF6B00] dark:hover:text-white transition-colors"
                            >
                              <ShoppingBag className="w-3.5 h-3.5" />
                              <span>
                                {isAr ? 'تصفح كل منتجات المتجر' : 'Browse All Store Products'}
                              </span>
                            </a>
                          </div>
                        )}
                      {msg.registered && (
                        <div className="mt-2 pt-2 border-t border-zinc-200 dark:border-white/10 flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            {isAr
                              ? 'تم تسجيل طلبك في الأكاديمية بنجاح'
                              : 'Course registration saved successfully'}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}

              {/* Typing indicator */}
              {isLoading && (
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-xl bg-[#FF6B00]/15 border border-[#FF6B00]/30 text-[#FF6B00] flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="rounded-2xl rounded-ts-sm bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200 dark:border-white/10 px-4 py-3 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] animate-bounce [animation-delay:0ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] animate-bounce [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] animate-bounce [animation-delay:300ms]" />
                  </div>
                </div>
              )}
            </div>

            {/* Footer / Input */}
            <div className="p-3 border-t border-zinc-200 dark:border-white/10 bg-zinc-50/90 dark:bg-[#0D0D10]/90 space-y-2">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  handleSend()
                }}
                className="flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isLoading}
                  placeholder={
                    isAr
                      ? 'اسأل عن كاميرا، عدسة، إضاءة، أو خدماتنا...'
                      : 'Ask about cameras, lenses, lighting, or services...'
                  }
                  className="flex-1 bg-white dark:bg-white/[0.06] border border-zinc-200 dark:border-white/10 focus:border-[#FF6B00]/70 rounded-2xl px-3.5 py-2.5 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 outline-none transition-colors disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  aria-label={isAr ? 'إرسال' : 'Send'}
                  className="w-10 h-10 rounded-2xl bg-[#FF6B00] hover:bg-[#ff7e1f] disabled:opacity-40 disabled:hover:bg-[#FF6B00] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer disabled:cursor-not-allowed shadow-[0_4px_16px_rgba(255,107,0,0.35)]"
                >
                  <Send className={`w-4 h-4 ${isAr ? '-scale-x-100' : ''}`} />
                </button>
              </form>

              <div className="flex items-center justify-between px-1 text-[11px] text-zinc-500">
                <span>
                  {isAr ? 'مدعوم بالذكاء الاصطناعي · مون ميديا' : 'Powered by Moon Media AI'}
                </span>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-emerald-400/90 hover:text-emerald-300 font-medium transition-colors"
                >
                  <MessageCircle className="w-3 h-3" />
                  <span>{isAr ? 'واتساب مباشر' : 'WhatsApp'}</span>
                </a>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isAr ? 'فتح المساعد الذكي' : 'Open AI Assistant'}
        className="group relative flex items-center gap-2.5 h-13 px-4 rounded-full bg-[#FF6B00] hover:bg-[#ff7e1f] text-white font-semibold text-sm shadow-[0_10px_35px_rgba(255,107,0,0.45)] border border-white/20 transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
      >
        <span className="relative flex items-center justify-center">
          {isOpen ? <X className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
          {!isOpen && (
            <span className="absolute -top-1 -end-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#FF6B00]" />
          )}
        </span>
        <span className="hidden sm:inline">
          {isOpen
            ? isAr
              ? 'إغلاق المحادثة'
              : 'Close Chat'
            : isAr
              ? 'المساعد الذكي'
              : 'AI Assistant'}
        </span>
      </button>
    </div>
  )
}
