import { useState, useRef, useEffect, type ChangeEvent } from 'react'
import {
  Save,
  RotateCcw,
  Download,
  Upload,
  Eye,
  EyeOff,
  LogOut,
  Plus,
  Trash2,
  CheckCircle2,
  Sparkles,
  Briefcase,
  Image as ImageIcon,
  GraduationCap,
  ListOrdered,
  PhoneCall,
  Settings,
  Building2,
  Globe,
  Database,
  Loader2,
  Bot,
  GripVertical,
  ArrowUp,
  ArrowDown,
  LayoutTemplate,
  AlertTriangle,
  X,
  ClipboardList,
  Brain,
  ShoppingBag,
  Sun,
  Moon,
} from 'lucide-react'
import { MoonLogo } from '../MoonLogo'
import { useTheme } from '../../context/ThemeContext'
import { WhatsAppAdminTab } from './WhatsAppAdminTab'
import { RegistrationsAdminTab } from './RegistrationsAdminTab'
import { AiTrainingTab } from './AiTrainingTab'
import { AdminSelect } from './AdminSelect'
import { SectionLinkInput } from './SectionLinkInput'
import {
  useContent,
  getDefaultSiteData,
  DEFAULT_SECTION_ORDER,
  type SiteData,
  type LangContent,
  type CustomSection,
} from '../../context/ContentContext'
import { apiChangePasscode, apiUploadImage } from '../../lib/api'
import type { Lang, PortfolioItem, ProductItem } from '../../data/content'

type AdminTab = string

interface AdminPageProps {
  uiLang: Lang
  onToggleUiLang: () => void
  onBackToSite: () => void
  onLogout: () => void
}

const INPUT_CLASS =
  'w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 focus:border-[#FF6B00] focus:outline-none text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 transition-colors'
const TEXTAREA_CLASS = `${INPUT_CLASS} resize-y min-h-[84px]`
const LABEL_CLASS = 'block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5'

function cloneData(data: SiteData): SiteData {
  return JSON.parse(JSON.stringify(data)) as SiteData
}

export function AdminPage({
  uiLang,
  onToggleUiLang,
  onBackToSite,
  onLogout,
}: AdminPageProps) {
  const { siteData, hasCustomChanges, backendConnected, saveSiteData, resetToDefaults } =
    useContent()
  const { theme, toggleTheme } = useTheme()
  const [draft, setDraft] = useState<SiteData>(() => cloneData(siteData))
  const [editLang, setEditLang] = useState<Lang>(uiLang)
  const [activeTab, setActiveTab] = useState<AdminTab>('hero')
  const [dirty, setDirty] = useState(false)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const [currentPass, setCurrentPass] = useState('')
  const [newPass, setNewPass] = useState('')
  const [passMsg, setPassMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [draggedSectionId, setDraggedSectionId] = useState<string | null>(null)
  const [confirmDialog, setConfirmDialog] = useState<{
    title: string
    message: string
    confirmLabel: string
    cancelLabel: string
    tone?: 'danger' | 'warning'
    onConfirm: () => void | Promise<void>
  } | null>(null)

  useEffect(() => {
    if (!dirty) {
      setDraft(cloneData(siteData))
    }
  }, [siteData, dirty])

  const importInputRef = useRef<HTMLInputElement>(null)
  const isAr = uiLang === 'ar'
  const t = draft.content[editLang]

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  const updateDraft = (updater: (prev: SiteData) => SiteData) => {
    setDraft((prev) => updater(cloneData(prev)))
    setDirty(true)
  }

  const updateLangSection = <K extends keyof LangContent>(
    section: K,
    value: LangContent[K]
  ) => {
    updateDraft((prev) => {
      prev.content[editLang][section] = value
      return prev
    })
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      await saveSiteData(draft)
      setDirty(false)
      showToast(isAr ? 'تم حفظ التعديلات في PostgreSQL!' : 'Changes saved to PostgreSQL!')
    } catch (err) {
      showToast(
        err instanceof Error
          ? err.message
          : isAr
          ? 'فشل حفظ التعديلات.'
          : 'Failed to save changes.'
      )
    } finally {
      setSaving(false)
    }
  }

  const handleReset = () => {
    setConfirmDialog({
      title: isAr ? 'استعادة المحتوى الافتراضي؟' : 'Restore Default Content?',
      message: isAr
        ? 'سيتم إرجاع جميع النصوص والأقسام إلى الحالة الأصلية للموقع. يمكنك تصدير نسخة احتياطية JSON قبل المتابعة إذا أردت.'
        : 'All text and custom sections will return to the original website defaults. You can export a JSON backup first if you’d like to keep a copy.',
      confirmLabel: isAr ? 'نعم، استعادة الافتراضي' : 'Yes, Restore Defaults',
      cancelLabel: isAr ? 'إلغاء' : 'Keep My Edits',
      tone: 'warning',
      onConfirm: async () => {
        setConfirmDialog(null)
        setSaving(true)
        try {
          await resetToDefaults()
          setDraft(getDefaultSiteData())
          setDirty(false)
          showToast(isAr ? 'تمت استعادة المحتوى الافتراضي.' : 'Content reset to defaults.')
        } catch {
          showToast(isAr ? 'فشل إعادة التعيين.' : 'Failed to reset content.')
        } finally {
          setSaving(false)
        }
      },
    })
  }

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `moon-media-content-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    showToast(isAr ? 'تم تصدير ملف النسخة الاحتياطية JSON.' : 'Exported JSON backup.')
  }

  const handleImportJson = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as SiteData
        if (!parsed.brand || !parsed.content?.en || !parsed.content?.ar) {
          throw new Error('Invalid format')
        }
        setDraft(parsed)
        await saveSiteData(parsed)
        setDirty(false)
        showToast(isAr ? 'تم استيراد المحتوى وحفظه في قاعدة البيانات!' : 'Imported & saved to PostgreSQL!')
      } catch {
        showToast(isAr ? 'ملف JSON غير صالح.' : 'Invalid JSON file format.')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const handleImageUpload = async (
    e: ChangeEvent<HTMLInputElement>,
    onLoad: (imageUrl: string) => void
  ) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const url = await apiUploadImage(file)
      onLoad(url)
      showToast(isAr ? 'تم رفع الصورة بنجاح.' : 'Image uploaded successfully.')
    } catch {
      showToast(isAr ? 'فشل رفع الصورة.' : 'Failed to upload image.')
    } finally {
      e.target.value = ''
    }
  }

  const handlePasscodeChange = async () => {
    if (newPass.trim().length < 4) {
      setPassMsg({
        ok: false,
        text: isAr
          ? 'يجب أن يكون الرمز الجديد 4 أحرف على الأقل.'
          : 'New passcode must be at least 4 characters.',
      })
      return
    }
    try {
      await apiChangePasscode(currentPass, newPass)
      setCurrentPass('')
      setNewPass('')
      setPassMsg({
        ok: true,
        text: isAr ? 'تم تحديث رمز الدخول في قاعدة البيانات.' : 'Admin passcode updated in PostgreSQL.',
      })
    } catch {
      setPassMsg({
        ok: false,
        text: isAr ? 'الرمز الحالي غير صحيح.' : 'Current passcode is incorrect.',
      })
    }
  }

  const sectionOrder =
    draft.brand.sectionOrder && draft.brand.sectionOrder.length > 0
      ? draft.brand.sectionOrder
      : [...DEFAULT_SECTION_ORDER]
  const hiddenSections = draft.brand.hiddenSections ?? []
  const customSections = t.customSections ?? []
  const activeCustomSection = customSections.find((s) => s.id === activeTab) ?? null

  const BUILTIN_SECTION_META: Record<
    string,
    { labelEn: string; labelAr: string; icon: typeof Sparkles }
  > = {
    hero: { labelEn: 'Hero Section', labelAr: 'القسم الرئيسي', icon: Sparkles },
    services: { labelEn: 'Services', labelAr: 'الخدمات', icon: Briefcase },
    portfolio: { labelEn: 'Portfolio', labelAr: 'معرض الأعمال', icon: ImageIcon },
    products: { labelEn: 'Store / Products', labelAr: 'المتجر والمنتجات', icon: ShoppingBag },
    academy: { labelEn: 'Academy', labelAr: 'الأكاديمية والدورات', icon: GraduationCap },
    process: { labelEn: 'Process', labelAr: 'آلية العمل', icon: ListOrdered },
    contact: { labelEn: 'Contact & Footer', labelAr: 'التواصل والتذييل', icon: PhoneCall },
  }

  const moveSection = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= sectionOrder.length || fromIndex === toIndex) return
    updateDraft((prev) => {
      const order =
        prev.brand.sectionOrder && prev.brand.sectionOrder.length > 0
          ? [...prev.brand.sectionOrder]
          : [...DEFAULT_SECTION_ORDER]
      const [moved] = order.splice(fromIndex, 1)
      order.splice(toIndex, 0, moved)
      prev.brand.sectionOrder = order
      return prev
    })
  }

  const toggleSectionVisibility = (id: string) => {
    updateDraft((prev) => {
      const hidden = new Set(prev.brand.hiddenSections ?? [])
      if (hidden.has(id)) {
        hidden.delete(id)
      } else {
        hidden.add(id)
      }
      prev.brand.hiddenSections = Array.from(hidden)
      return prev
    })
  }

  const addNewCustomSection = () => {
    const id = `custom-${Date.now()}`
    const newAr: CustomSection = {
      id,
      eyebrow: 'قسم جديد',
      title: 'عنوان القسم الجديد',
      subtitle: 'وصف مختصر يظهر أسفل العنوان الرئيسي.',
      body: 'اكتب هنا تفاصيل هذا القسم أو العرض أو المعلومات التي تود إبرازها لزوار موقع مون ميديا.',
      image: '/images/hero-studio.jpg',
      ctaText: 'تواصل معنا الآن',
      ctaUrl: '#contact',
      layout: 'image-right',
    }
    const newEn: CustomSection = {
      id,
      eyebrow: 'New Section',
      title: 'New Section Title',
      subtitle: 'Short subtitle displayed below the main heading.',
      body: 'Add details, highlights, or announcements you want to showcase on the Moon Media website.',
      image: '/images/hero-studio.jpg',
      ctaText: 'Contact Us',
      ctaUrl: '#contact',
      layout: 'image-right',
    }

    updateDraft((prev) => {
      const order =
        prev.brand.sectionOrder && prev.brand.sectionOrder.length > 0
          ? [...prev.brand.sectionOrder]
          : [...DEFAULT_SECTION_ORDER]
      const contactIdx = order.indexOf('contact')
      if (contactIdx >= 0) {
        order.splice(contactIdx, 0, id)
      } else {
        order.push(id)
      }
      prev.brand.sectionOrder = order
      prev.content.ar.customSections = [...(prev.content.ar.customSections ?? []), newAr]
      prev.content.en.customSections = [...(prev.content.en.customSections ?? []), newEn]
      return prev
    })
    setActiveTab(id)
    showToast(isAr ? 'تمت إضافة قسم جديد! لا تنسَ حفظ التغييرات.' : 'New section added! Remember to Save Changes.')
  }

  const updateCustomSection = (id: string, patch: Partial<CustomSection>) => {
    updateDraft((prev) => {
      const list = prev.content[editLang].customSections ?? []
      prev.content[editLang].customSections = list.map((s) =>
        s.id === id ? { ...s, ...patch } : s
      )
      // Keep layout & image synced across both languages for convenience
      const otherLang: Lang = editLang === 'ar' ? 'en' : 'ar'
      if (patch.layout !== undefined || patch.image !== undefined) {
        const otherList = prev.content[otherLang].customSections ?? []
        prev.content[otherLang].customSections = otherList.map((s) =>
          s.id === id
            ? {
                ...s,
                ...(patch.layout !== undefined ? { layout: patch.layout } : {}),
                ...(patch.image !== undefined ? { image: patch.image } : {}),
              }
            : s
        )
      }
      return prev
    })
  }

  const deleteCustomSection = (id: string) => {
    const secTitle =
      (draft.content[uiLang].customSections ?? []).find((s) => s.id === id)?.title ||
      (isAr ? 'هذا القسم' : 'this section')

    setConfirmDialog({
      title: isAr ? 'إزالة القسم من الموقع؟' : 'Remove this section?',
      message: isAr
        ? `هل أنت متأكد من إزالة "${secTitle}"؟ إذا أردت إخفاءه مؤقتاً فقط يمكنك استخدام أيقونة العين (👁) بدلاً من الحذف.`
        : `Are you sure you want to remove "${secTitle}"? If you only want to hide it temporarily, you can use the eye icon instead.`,
      confirmLabel: isAr ? 'نعم، إزالة القسم' : 'Yes, Remove Section',
      cancelLabel: isAr ? 'إبقاء القسم' : 'Keep Section',
      tone: 'danger',
      onConfirm: () => {
        setConfirmDialog(null)
        updateDraft((prev) => {
          prev.brand.sectionOrder = (prev.brand.sectionOrder ?? [...DEFAULT_SECTION_ORDER]).filter(
            (item) => item !== id
          )
          prev.brand.hiddenSections = (prev.brand.hiddenSections ?? []).filter(
            (item) => item !== id
          )
          prev.content.ar.customSections = (prev.content.ar.customSections ?? []).filter(
            (s) => s.id !== id
          )
          prev.content.en.customSections = (prev.content.en.customSections ?? []).filter(
            (s) => s.id !== id
          )
          return prev
        })
        setActiveTab('hero')
        showToast(isAr ? 'تمت إزالة القسم بنجاح.' : 'Section removed.')
      },
    })
  }

  const utilityNavItems: { id: AdminTab; labelEn: string; labelAr: string; icon: typeof Sparkles }[] = [
    { id: 'brand', labelEn: 'Brand & Links', labelAr: 'الهوية والروابط', icon: Building2 },
    { id: 'whatsapp', labelEn: 'WhatsApp & AI', labelAr: 'واتساب والذكاء الاصطناعي', icon: Bot },
    { id: 'training', labelEn: 'AI Training', labelAr: 'تدريب الذكاء الاصطناعي', icon: Brain },
    { id: 'registrations', labelEn: 'Course Registrations', labelAr: 'تسجيلات الدورات', icon: ClipboardList },
    { id: 'settings', labelEn: 'Backup & Security', labelAr: 'النسخ الاحتياطي والأمان', icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100 flex flex-col transition-colors duration-300">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#0D0D10]/95 backdrop-blur-xl border-b border-zinc-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <MoonLogo size={36} className="rounded-full shadow-md shadow-[#FF6B00]/20" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm sm:text-base font-extrabold text-zinc-950 dark:text-white">
                  {isAr ? 'لوحة إدارة مون ميديا' : 'Moon Media Admin'}
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                    backendConnected
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                      : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
                  }`}
                >
                  <Database className="w-3 h-3" />
                  <span>{backendConnected ? 'PostgreSQL' : isAr ? 'غير متصل' : 'OFFLINE'}</span>
                </span>
              </div>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {dirty
                  ? isAr
                    ? 'لديك تعديلات غير محفوظة'
                    : 'You have unsaved changes'
                  : hasCustomChanges
                  ? isAr
                    ? 'محفوظ في قاعدة بيانات PostgreSQL'
                    : 'Synced with PostgreSQL'
                  : isAr
                  ? 'المحتوى الافتراضي'
                  : 'Using default content'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Editing language switcher */}
            <div className="inline-flex rounded-xl bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-0.5">
              <button
                type="button"
                onClick={() => setEditLang('ar')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  editLang === 'ar'
                    ? 'bg-[#FF6B00] text-white'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                {isAr ? 'تعديل: العربية' : 'Edit: AR'}
              </button>
              <button
                type="button"
                onClick={() => setEditLang('en')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  editLang === 'en'
                    ? 'bg-[#FF6B00] text-white'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                {isAr ? 'تعديل: EN' : 'Edit: EN'}
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              title={
                theme === 'dark'
                  ? isAr
                    ? 'التبديل للوضع النهاري'
                    : 'Switch to light mode'
                  : isAr
                    ? 'التبديل للوضع الليلي'
                    : 'Switch to dark mode'
              }
              aria-label={
                theme === 'dark'
                  ? isAr
                    ? 'التبديل للوضع النهاري'
                    : 'Switch to light mode'
                  : isAr
                    ? 'التبديل للوضع الليلي'
                    : 'Switch to dark mode'
              }
              className="p-2 rounded-xl text-zinc-700 dark:text-zinc-200 hover:text-[#FF6B00] dark:hover:text-[#FF8A33] bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200/80 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#FF8A33]" />
              ) : (
                <Moon className="w-4 h-4 text-[#FF6B00]" />
              )}
            </button>

            <button
              type="button"
              onClick={onToggleUiLang}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-zinc-700 dark:text-zinc-200 bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200/80 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 cursor-pointer"
              title="Switch admin UI language"
            >
              <Globe className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>{isAr ? 'EN' : 'عربي'}</span>
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white transition-all cursor-pointer disabled:opacity-60 ${
                dirty
                  ? 'bg-[#FF6B00] hover:bg-[#FF8A33] shadow-lg shadow-[#FF6B00]/30'
                  : 'bg-emerald-600/90 hover:bg-emerald-500'
              }`}
            >
              {saving ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Save className="w-3.5 h-3.5" />
              )}
              <span>{isAr ? 'حفظ التغييرات' : 'Save Changes'}</span>
            </button>

            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-zinc-700 dark:text-zinc-200 bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200/80 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>{isAr ? 'معاينة الموقع' : 'View Site'}</span>
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="p-2 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 bg-zinc-100 dark:bg-white/5 hover:bg-red-500/10 border border-zinc-200 dark:border-white/10 transition-colors cursor-pointer"
              title={isAr ? 'تسجيل الخروج' : 'Logout'}
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Friendly Confirmation Modal */}
      {confirmDialog && (
        <div
          onClick={() => setConfirmDialog(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/15 p-6 sm:p-7 shadow-2xl space-y-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border ${
                    confirmDialog.tone === 'warning'
                      ? 'bg-amber-500/15 border-amber-500/30 text-amber-600 dark:text-amber-400'
                      : 'bg-red-500/15 border-red-500/30 text-red-600 dark:text-red-400'
                  }`}
                >
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-zinc-950 dark:text-white">{confirmDialog.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setConfirmDialog(null)}
                className="p-1.5 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">{confirmDialog.message}</p>

            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDialog(null)}
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-200 bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200/80 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 transition-colors cursor-pointer"
              >
                {confirmDialog.cancelLabel}
              </button>
              <button
                type="button"
                onClick={() => confirmDialog.onConfirm()}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white transition-all shadow-lg cursor-pointer ${
                  confirmDialog.tone === 'warning'
                    ? 'bg-[#FF6B00] hover:bg-[#FF8A33] shadow-[#FF6B00]/25'
                    : 'bg-red-600 hover:bg-red-500 shadow-red-600/25'
                }`}
              >
                {confirmDialog.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 end-5 z-50 flex items-center gap-2 px-4 py-3 rounded-2xl bg-white dark:bg-[#141418] border border-[#FF6B00]/50 text-sm font-semibold text-zinc-950 dark:text-white shadow-2xl">
          <CheckCircle2 className="w-4 h-4 text-[#FF6B00]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 flex-1 grid lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-3">
          {/* Reorderable Website Sections */}
          <div className="rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-2.5 space-y-1.5">
            <div className="flex items-center justify-between px-2 pt-1 pb-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {isAr ? 'أقسام الموقع (اسحب للترتيب)' : 'Page Sections (Drag to Move)'}
              </span>
            </div>

            <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
              {sectionOrder.map((secId, idx) => {
                const builtin = BUILTIN_SECTION_META[secId]
                const custom = !builtin
                  ? (draft.content[uiLang].customSections ?? []).find((s) => s.id === secId) ??
                    (draft.content[editLang].customSections ?? []).find((s) => s.id === secId)
                  : null
                if (!builtin && !custom) return null

                const Icon = builtin ? builtin.icon : LayoutTemplate
                const label = builtin
                  ? isAr
                    ? builtin.labelAr
                    : builtin.labelEn
                  : custom?.title || (isAr ? 'قسم مخصص' : 'Custom Section')
                const active = activeTab === secId
                const isHidden = hiddenSections.includes(secId)

                return (
                  <div
                    key={secId}
                    draggable
                    onDragStart={() => setDraggedSectionId(secId)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => {
                      if (!draggedSectionId || draggedSectionId === secId) return
                      const fromIdx = sectionOrder.indexOf(draggedSectionId)
                      const toIdx = sectionOrder.indexOf(secId)
                      if (fromIdx !== -1 && toIdx !== -1) {
                        moveSection(fromIdx, toIdx)
                      }
                      setDraggedSectionId(null)
                    }}
                    onDragEnd={() => setDraggedSectionId(null)}
                    className={`group flex items-center gap-1 rounded-xl px-1.5 py-1 transition-all ${
                      active
                        ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/25'
                        : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/5'
                    } ${draggedSectionId === secId ? 'opacity-50' : ''} ${
                      isHidden && !active ? 'opacity-50' : ''
                    }`}
                  >
                    <span
                      className={`p-1 cursor-grab active:cursor-grabbing shrink-0 ${
                        active ? 'text-white/75' : 'text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-700 dark:group-hover:text-zinc-300'
                      }`}
                      title={isAr ? 'اسحب لتغيير الترتيب' : 'Drag to reorder'}
                    >
                      <GripVertical className="w-3.5 h-3.5" />
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveTab(secId)}
                      className="flex-1 min-w-0 flex items-center gap-2 py-1.5 text-xs sm:text-sm font-semibold text-start cursor-pointer"
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{label}</span>
                    </button>

                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveSection(idx, idx - 1)}
                        className={`p-1 rounded-lg transition-colors cursor-pointer disabled:opacity-25 ${
                          active
                            ? 'hover:bg-black/20 text-white'
                            : 'hover:bg-zinc-200/80 dark:hover:bg-white/10 text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                        }`}
                        title={isAr ? 'تحريك لأعلى' : 'Move up'}
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === sectionOrder.length - 1}
                        onClick={() => moveSection(idx, idx + 1)}
                        className={`p-1 rounded-lg transition-colors cursor-pointer disabled:opacity-25 ${
                          active
                            ? 'hover:bg-black/20 text-white'
                            : 'hover:bg-zinc-200/80 dark:hover:bg-white/10 text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                        }`}
                        title={isAr ? 'تحريك لأسفل' : 'Move down'}
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSectionVisibility(secId)}
                        className={`p-1 rounded-lg transition-colors cursor-pointer ${
                          active
                            ? 'hover:bg-black/20 text-white'
                            : isHidden
                            ? 'text-red-500 dark:text-red-400 hover:bg-zinc-200/80 dark:hover:bg-white/10'
                            : 'hover:bg-zinc-200/80 dark:hover:bg-white/10 text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                        }`}
                        title={
                          isHidden
                            ? isAr
                              ? 'إظهار القسم'
                              : 'Show section'
                            : isAr
                            ? 'إخفاء القسم'
                            : 'Hide section'
                        }
                      >
                        {isHidden ? (
                          <EyeOff className="w-3.5 h-3.5" />
                        ) : (
                          <Eye className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            <button
              type="button"
              onClick={addNewCustomSection}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold text-[#E05D00] dark:text-[#FF8A33] bg-[#FF6B00]/10 hover:bg-[#FF6B00] hover:text-white border border-dashed border-[#FF6B00]/40 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{isAr ? 'إضافة قسم جديد' : 'Add New Section'}</span>
            </button>
          </div>

          {/* Utility Tabs */}
          <div className="rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-2 flex lg:flex-col gap-1 overflow-x-auto">
            {utilityNavItems.map((item) => {
              const Icon = item.icon
              const active = activeTab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/25'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{isAr ? item.labelAr : item.labelEn}</span>
                </button>
              )
            })}
          </div>
        </aside>

        {/* Editor Content */}
        <main className="lg:col-span-9 space-y-6">
          {/* BRAND & LINKS */}
          {activeTab === 'brand' && (
            <section className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 sm:p-7 space-y-6">
              <div>
                <h2 className="text-xl font-extrabold text-zinc-950 dark:text-white">
                  {isAr ? 'الهوية والروابط العامة' : 'Brand & Global Links'}
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  {isAr
                    ? 'روابط التواصل تنطبق على كلا اللغتين، واسم العلامة يتبع لغة التعديل المختارة.'
                    : 'Social & contact URLs apply to both languages; brand name follows the selected edit language.'}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>
                    {isAr ? `اسم الشركة (${editLang.toUpperCase()})` : `Brand Name (${editLang.toUpperCase()})`}
                  </label>
                  <input
                    className={INPUT_CLASS}
                    value={t.brandName}
                    onChange={(e) => updateLangSection('brandName', e.target.value)}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>
                    {isAr ? `الوصف المختصر (${editLang.toUpperCase()})` : `Brand Subtitle (${editLang.toUpperCase()})`}
                  </label>
                  <input
                    className={INPUT_CLASS}
                    value={t.brandSub}
                    onChange={(e) => updateLangSection('brandSub', e.target.value)}
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-200 dark:border-white/10 grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>Instagram Handle</label>
                  <input
                    dir="ltr"
                    className={INPUT_CLASS}
                    value={draft.brand.handle}
                    onChange={(e) =>
                      updateDraft((p) => {
                        p.brand.handle = e.target.value
                        return p
                      })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Phone Display</label>
                  <input
                    dir="ltr"
                    className={INPUT_CLASS}
                    value={draft.brand.phoneDisplay}
                    onChange={(e) =>
                      updateDraft((p) => {
                        p.brand.phoneDisplay = e.target.value
                        return p
                      })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Instagram URL</label>
                  <input
                    dir="ltr"
                    className={INPUT_CLASS}
                    value={draft.brand.instagramUrl}
                    onChange={(e) =>
                      updateDraft((p) => {
                        p.brand.instagramUrl = e.target.value
                        return p
                      })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>WhatsApp URL</label>
                  <input
                    dir="ltr"
                    className={INPUT_CLASS}
                    value={draft.brand.whatsappUrl}
                    onChange={(e) =>
                      updateDraft((p) => {
                        p.brand.whatsappUrl = e.target.value
                        return p
                      })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Google Maps URL</label>
                  <input
                    dir="ltr"
                    className={INPUT_CLASS}
                    value={draft.brand.mapsUrl}
                    onChange={(e) =>
                      updateDraft((p) => {
                        p.brand.mapsUrl = e.target.value
                        return p
                      })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Website URL</label>
                  <input
                    dir="ltr"
                    className={INPUT_CLASS}
                    value={draft.brand.websiteUrl}
                    onChange={(e) =>
                      updateDraft((p) => {
                        p.brand.websiteUrl = e.target.value
                        return p
                      })
                    }
                  />
                </div>
              </div>
            </section>
          )}

          {/* HERO SECTION */}
          {activeTab === 'hero' && (
            <section className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 sm:p-7 space-y-6">
              <h2 className="text-xl font-extrabold text-zinc-950 dark:text-white">
                {isAr ? `القسم الرئيسي (${editLang.toUpperCase()})` : `Hero Section (${editLang.toUpperCase()})`}
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={LABEL_CLASS}>{isAr ? 'الشارة العلوية' : 'Top Badge'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.hero.badge}
                    onChange={(e) =>
                      updateLangSection('hero', { ...t.hero, badge: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'العنوان (السطر الأول)' : 'Headline Top'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.hero.headlineTop}
                    onChange={(e) =>
                      updateLangSection('hero', { ...t.hero, headlineTop: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'العنوان المميز (برتقالي)' : 'Headline Accent'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.hero.headlineAccent}
                    onChange={(e) =>
                      updateLangSection('hero', { ...t.hero, headlineAccent: e.target.value })
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL_CLASS}>{isAr ? 'النص التعريفي' : 'Subheadline'}</label>
                  <textarea
                    className={TEXTAREA_CLASS}
                    value={t.hero.subheadline}
                    onChange={(e) =>
                      updateLangSection('hero', { ...t.hero, subheadline: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'زر الدعوة الرئيسي' : 'Primary CTA'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.hero.primaryCta}
                    onChange={(e) =>
                      updateLangSection('hero', { ...t.hero, primaryCta: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'الزر الثانوي' : 'Secondary CTA'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.hero.secondaryCta}
                    onChange={(e) =>
                      updateLangSection('hero', { ...t.hero, secondaryCta: e.target.value })
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <SectionLinkInput
                    isAr={isAr}
                    customSections={customSections}
                    label={isAr ? 'توجيه الزر الرئيسي (قسم أو رابط)' : 'Primary CTA Forward (Section or URL)'}
                    value={t.hero.primaryCtaUrl ?? '#contact'}
                    onChange={(val) =>
                      updateLangSection('hero', { ...t.hero, primaryCtaUrl: val })
                    }
                    placeholder="#contact"
                    allowEmpty={false}
                  />
                </div>
                <div className="sm:col-span-2">
                  <SectionLinkInput
                    isAr={isAr}
                    customSections={customSections}
                    label={isAr ? 'توجيه الزر الثانوي (قسم أو رابط)' : 'Secondary CTA Forward (Section or URL)'}
                    value={t.hero.secondaryCtaUrl ?? '#work'}
                    onChange={(val) =>
                      updateLangSection('hero', { ...t.hero, secondaryCtaUrl: val })
                    }
                    placeholder="#work"
                    allowEmpty={false}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'عنوان بطاقة الاستوديو' : 'Showreel Label'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.hero.reelLabel}
                    onChange={(e) =>
                      updateLangSection('hero', { ...t.hero, reelLabel: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'تفاصيل الاستوديو' : 'Showreel Meta'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.hero.reelMeta}
                    onChange={(e) =>
                      updateLangSection('hero', { ...t.hero, reelMeta: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Stats */}
              <div className="pt-4 border-t border-zinc-200 dark:border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-zinc-950 dark:text-white">
                    {isAr ? 'الإحصائيات' : 'Stats Bar'}
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      updateLangSection('hero', {
                        ...t.hero,
                        stats: [...t.hero.stats, { value: '100+', label: isAr ? 'إحصائية جديدة' : 'New Stat' }],
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#FF6B00]/15 text-[#FF8A33] hover:bg-[#FF6B00] hover:text-white transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إضافة إحصائية' : 'Add Stat'}</span>
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  {t.hero.stats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 flex items-end gap-2.5"
                    >
                      <div className="w-24 shrink-0">
                        <label className={LABEL_CLASS}>{isAr ? 'الرقم' : 'Value'}</label>
                        <input
                          className={INPUT_CLASS}
                          value={stat.value}
                          onChange={(e) => {
                            const next = [...t.hero.stats]
                            next[idx] = { ...next[idx], value: e.target.value }
                            updateLangSection('hero', { ...t.hero, stats: next })
                          }}
                        />
                      </div>
                      <div className="flex-1">
                        <label className={LABEL_CLASS}>{isAr ? 'الوصف' : 'Label'}</label>
                        <input
                          className={INPUT_CLASS}
                          value={stat.label}
                          onChange={(e) => {
                            const next = [...t.hero.stats]
                            next[idx] = { ...next[idx], label: e.target.value }
                            updateLangSection('hero', { ...t.hero, stats: next })
                          }}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const next = t.hero.stats.filter((_, i) => i !== idx)
                          updateLangSection('hero', { ...t.hero, stats: next })
                        }}
                        className="p-2.5 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-500/10 cursor-pointer"
                        aria-label="Delete stat"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* SERVICES */}
          {activeTab === 'services' && (
            <section className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 sm:p-7 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-extrabold text-zinc-950 dark:text-white">
                  {isAr ? `قسم الخدمات (${editLang.toUpperCase()})` : `Services Section (${editLang.toUpperCase()})`}
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    updateLangSection('services', {
                      ...t.services,
                      items: [
                        ...t.services.items,
                        {
                          id: `service-${Date.now()}`,
                          title: isAr ? 'خدمة جديدة' : 'New Service',
                          description: isAr ? 'وصف الخدمة الجديدة...' : 'Describe the new service...',
                          tags: [isAr ? 'جديد' : 'New'],
                          featured: false,
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#FF6B00] hover:bg-[#FF8A33] text-white cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isAr ? 'إضافة خدمة' : 'Add Service'}</span>
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'العنوان الفرعي الصغير' : 'Eyebrow'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.services.eyebrow}
                    onChange={(e) =>
                      updateLangSection('services', { ...t.services, eyebrow: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'العنوان الرئيسي' : 'Section Title'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.services.title}
                    onChange={(e) =>
                      updateLangSection('services', { ...t.services, title: e.target.value })
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL_CLASS}>{isAr ? 'الوصف' : 'Subtitle'}</label>
                  <textarea
                    className={TEXTAREA_CLASS}
                    value={t.services.subtitle}
                    onChange={(e) =>
                      updateLangSection('services', { ...t.services, subtitle: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-zinc-200 dark:border-white/10">
                {t.services.items.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-5 rounded-2xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#FF8A33]">
                        #{idx + 1} — {item.title || 'Service'}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const next = t.services.items.filter((_, i) => i !== idx)
                          updateLangSection('services', { ...t.services, items: next })
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs text-red-400 hover:bg-red-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{isAr ? 'حذف' : 'Remove'}</span>
                      </button>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className={LABEL_CLASS}>{isAr ? 'عنوان الخدمة' : 'Title'}</label>
                        <input
                          className={INPUT_CLASS}
                          value={item.title}
                          onChange={(e) => {
                            const next = [...t.services.items]
                            next[idx] = { ...next[idx], title: e.target.value }
                            updateLangSection('services', { ...t.services, items: next })
                          }}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>
                          {isAr ? 'الوسوم (مفصولة بفاصلة)' : 'Tags (comma-separated)'}
                        </label>
                        <input
                          className={INPUT_CLASS}
                          value={item.tags.join(', ')}
                          onChange={(e) => {
                            const next = [...t.services.items]
                            next[idx] = {
                              ...next[idx],
                              tags: e.target.value
                                .split(',')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            }
                            updateLangSection('services', { ...t.services, items: next })
                          }}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={LABEL_CLASS}>{isAr ? 'الوصف' : 'Description'}</label>
                        <textarea
                          className={TEXTAREA_CLASS}
                          value={item.description}
                          onChange={(e) => {
                            const next = [...t.services.items]
                            next[idx] = { ...next[idx], description: e.target.value }
                            updateLangSection('services', { ...t.services, items: next })
                          }}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <SectionLinkInput
                          isAr={isAr}
                          customSections={customSections}
                          label={
                            isAr
                              ? 'توجيه عند الضغط (اختر قسماً أو ضع رابطاً)'
                              : 'Forward on Click (Pick a Section or URL)'
                          }
                          value={item.linkUrl ?? '#contact'}
                          onChange={(val) => {
                            const next = [...t.services.items]
                            next[idx] = { ...next[idx], linkUrl: val }
                            updateLangSection('services', { ...t.services, items: next })
                          }}
                          placeholder="#work, #products, #academy, or https://..."
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* PORTFOLIO */}
          {activeTab === 'portfolio' && (
            <section className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 sm:p-7 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-extrabold text-zinc-950 dark:text-white">
                  {isAr ? `معرض الأعمال (${editLang.toUpperCase()})` : `Portfolio (${editLang.toUpperCase()})`}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    const newItem: PortfolioItem = {
                      id: `project-${Date.now()}`,
                      category: 'commercial',
                      client: isAr ? 'عميل جديد' : 'New Client',
                      title: isAr ? 'عنوان المشروع الجديد' : 'New Project Title',
                      description: isAr ? 'تفاصيل المشروع...' : 'Project description...',
                      tag: isAr ? 'ريلز تجارية' : 'Commercial Reel',
                      image: '/images/portfolio-commercial.jpg',
                      reelUrl: draft.brand.instagramUrl,
                      specs: '4K 60fps • 9:16 Reels',
                      deliverables: [isAr ? 'تصوير ومونتاج' : 'Filming & Editing'],
                      gallery: [
                        {
                          image: '/images/portfolio-commercial.jpg',
                          caption: isAr ? 'لقطة رئيسية للمشروع' : 'Main project frame',
                        },
                      ],
                    }
                    updateLangSection('portfolio', {
                      ...t.portfolio,
                      items: [newItem, ...t.portfolio.items],
                    })
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#FF6B00] hover:bg-[#FF8A33] text-white cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isAr ? 'إضافة عمل جديد' : 'Add Project'}</span>
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'العنوان الفرعي الصغير' : 'Eyebrow'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.portfolio.eyebrow}
                    onChange={(e) =>
                      updateLangSection('portfolio', { ...t.portfolio, eyebrow: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'العنوان الرئيسي' : 'Title'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.portfolio.title}
                    onChange={(e) =>
                      updateLangSection('portfolio', { ...t.portfolio, title: e.target.value })
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL_CLASS}>{isAr ? 'الوصف' : 'Subtitle'}</label>
                  <textarea
                    className={TEXTAREA_CLASS}
                    value={t.portfolio.subtitle}
                    onChange={(e) =>
                      updateLangSection('portfolio', { ...t.portfolio, subtitle: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="space-y-5 pt-4 border-t border-zinc-200 dark:border-white/10">
                {t.portfolio.items.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-5 rounded-2xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-14 h-10 rounded-lg object-cover border border-zinc-200 dark:border-white/10"
                        />
                        <div>
                          <div className="text-sm font-bold text-zinc-950 dark:text-white">{item.title}</div>
                          <div className="text-xs text-[#FF8A33]">{item.client}</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const next = t.portfolio.items.filter((_, i) => i !== idx)
                          updateLangSection('portfolio', { ...t.portfolio, items: next })
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs text-red-400 hover:bg-red-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{isAr ? 'حذف العمل' : 'Delete'}</span>
                      </button>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <div>
                        <label className={LABEL_CLASS}>{isAr ? 'العميل' : 'Client'}</label>
                        <input
                          className={INPUT_CLASS}
                          value={item.client}
                          onChange={(e) => {
                            const next = [...t.portfolio.items]
                            next[idx] = { ...next[idx], client: e.target.value }
                            updateLangSection('portfolio', { ...t.portfolio, items: next })
                          }}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>{isAr ? 'التصنيف' : 'Category'}</label>
                        <AdminSelect
                          value={item.category}
                          options={[
                            { value: 'commercial', label: isAr ? 'تجاري وإعلاني' : 'Commercial', dotClass: 'bg-[#FF6B00]' },
                            { value: 'studio', label: isAr ? 'استوديو وتصميم' : 'Studio & Brand', dotClass: 'bg-sky-400' },
                            { value: 'events', label: isAr ? 'أعراس ومنتجات' : 'Weddings & Lifestyle', dotClass: 'bg-emerald-400' },
                          ]}
                          onChange={(val) => {
                            const next = [...t.portfolio.items]
                            next[idx] = {
                              ...next[idx],
                              category: val as PortfolioItem['category'],
                            }
                            updateLangSection('portfolio', { ...t.portfolio, items: next })
                          }}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>{isAr ? 'الوسم (Badge)' : 'Tag'}</label>
                        <input
                          className={INPUT_CLASS}
                          value={item.tag}
                          onChange={(e) => {
                            const next = [...t.portfolio.items]
                            next[idx] = { ...next[idx], tag: e.target.value }
                            updateLangSection('portfolio', { ...t.portfolio, items: next })
                          }}
                        />
                      </div>
                      <div className="sm:col-span-2 lg:col-span-3">
                        <label className={LABEL_CLASS}>{isAr ? 'عنوان المشروع' : 'Project Title'}</label>
                        <input
                          className={INPUT_CLASS}
                          value={item.title}
                          onChange={(e) => {
                            const next = [...t.portfolio.items]
                            next[idx] = { ...next[idx], title: e.target.value }
                            updateLangSection('portfolio', { ...t.portfolio, items: next })
                          }}
                        />
                      </div>
                      <div className="sm:col-span-2 lg:col-span-3">
                        <label className={LABEL_CLASS}>{isAr ? 'الوصف' : 'Description'}</label>
                        <textarea
                          className={TEXTAREA_CLASS}
                          value={item.description}
                          onChange={(e) => {
                            const next = [...t.portfolio.items]
                            next[idx] = { ...next[idx], description: e.target.value }
                            updateLangSection('portfolio', { ...t.portfolio, items: next })
                          }}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={LABEL_CLASS}>
                          {isAr ? 'رابط الصورة الرئيسية (أو رفع صورة)' : 'Cover Image URL (or Upload)'}
                        </label>
                        <div className="flex gap-2">
                          <input
                            dir="ltr"
                            className={INPUT_CLASS}
                            value={item.image}
                            onChange={(e) => {
                              const next = [...t.portfolio.items]
                              next[idx] = { ...next[idx], image: e.target.value }
                              updateLangSection('portfolio', { ...t.portfolio, items: next })
                            }}
                          />
                          <label className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200/80 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 text-xs font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer">
                            <Upload className="w-3.5 h-3.5 text-[#FF6B00]" />
                            <span>{isAr ? 'رفع' : 'Upload'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleImageUpload(e, (dataUrl) => {
                                  const next = [...t.portfolio.items]
                                  next[idx] = { ...next[idx], image: dataUrl }
                                  updateLangSection('portfolio', { ...t.portfolio, items: next })
                                })
                              }
                            />
                          </label>
                        </div>
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>Instagram Reel URL</label>
                        <input
                          dir="ltr"
                          className={INPUT_CLASS}
                          value={item.reelUrl}
                          onChange={(e) => {
                            const next = [...t.portfolio.items]
                            next[idx] = { ...next[idx], reelUrl: e.target.value }
                            updateLangSection('portfolio', { ...t.portfolio, items: next })
                          }}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={LABEL_CLASS}>{isAr ? 'مواصفات الإنتاج' : 'Production Specs'}</label>
                        <input
                          className={INPUT_CLASS}
                          value={item.specs}
                          onChange={(e) => {
                            const next = [...t.portfolio.items]
                            next[idx] = { ...next[idx], specs: e.target.value }
                            updateLangSection('portfolio', { ...t.portfolio, items: next })
                          }}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>
                          {isAr ? 'المخرجات (بفاصلة)' : 'Deliverables (comma-separated)'}
                        </label>
                        <input
                          className={INPUT_CLASS}
                          value={item.deliverables.join(', ')}
                          onChange={(e) => {
                            const next = [...t.portfolio.items]
                            next[idx] = {
                              ...next[idx],
                              deliverables: e.target.value
                                .split(',')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            }
                            updateLangSection('portfolio', { ...t.portfolio, items: next })
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* PRODUCTS / STORE */}
          {activeTab === 'products' && (
            <section className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 sm:p-7 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-extrabold text-zinc-950 dark:text-white">
                  {isAr
                    ? `المتجر والمنتجات (${editLang.toUpperCase()})`
                    : `Store & Products (${editLang.toUpperCase()})`}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    const newProduct: ProductItem = {
                      id: `prod-${Date.now()}`,
                      category: 'accessories',
                      name: editLang === 'ar' ? 'منتج جديد' : 'New Product',
                      description:
                        editLang === 'ar'
                          ? 'وصف مختصر للمنتج ومميزاته.'
                          : 'Short description of this product.',
                      price: 100,
                      currency: editLang === 'ar' ? 'شيكل' : '₪',
                      badge: editLang === 'ar' ? 'جديد' : 'New',
                      image: '/images/hero-studio.jpg',
                      specs: editLang === 'ar' ? 'جودة عالية • متوفر الآن' : 'High Quality • Ready Now',
                      features: [],
                      inStock: true,
                    }
                    updateLangSection('products', {
                      ...t.products,
                      items: [newProduct, ...(t.products.items ?? [])],
                    })
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#FF6B00] hover:bg-[#FF8A33] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isAr ? 'إضافة منتج' : 'Add Product'}</span>
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'العنوان الفرعي الصغير' : 'Eyebrow'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.products.eyebrow}
                    onChange={(e) =>
                      updateLangSection('products', { ...t.products, eyebrow: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'العنوان الرئيسي' : 'Section Title'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.products.title}
                    onChange={(e) =>
                      updateLangSection('products', { ...t.products, title: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <label className={LABEL_CLASS}>{isAr ? 'الوصف' : 'Subtitle'}</label>
                <textarea
                  className={TEXTAREA_CLASS}
                  value={t.products.subtitle}
                  onChange={(e) =>
                    updateLangSection('products', { ...t.products, subtitle: e.target.value })
                  }
                />
              </div>

              <div className="space-y-4">
                {(t.products.items ?? []).map((item, idx) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 p-5 space-y-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 rounded-xl object-cover border border-zinc-200 dark:border-white/10"
                        />
                        <div>
                          <div className="text-sm font-bold text-zinc-950 dark:text-white">{item.name}</div>
                          <div className="text-xs text-[#FF8A33]">
                            {item.price} {item.currency}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const next = t.products.items.filter((_, i) => i !== idx)
                          updateLangSection('products', { ...t.products, items: next })
                        }}
                        className="p-2 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-500/10 cursor-pointer"
                        title={isAr ? 'حذف المنتج' : 'Delete product'}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <label className={LABEL_CLASS}>{isAr ? 'اسم المنتج' : 'Product Name'}</label>
                        <input
                          className={INPUT_CLASS}
                          value={item.name}
                          onChange={(e) => {
                            const next = [...t.products.items]
                            next[idx] = { ...item, name: e.target.value }
                            updateLangSection('products', { ...t.products, items: next })
                          }}
                        />
                      </div>

                      <div>
                        <label className={LABEL_CLASS}>{isAr ? 'التصنيف' : 'Category'}</label>
                        <AdminSelect
                          value={item.category}
                          onChange={(val) => {
                            const next = [...t.products.items]
                            next[idx] = { ...item, category: val }
                            updateLangSection('products', { ...t.products, items: next })
                          }}
                          options={(t.products.categories ?? [])
                            .filter((c) => c.id !== 'all')
                            .map((c) => ({ value: c.id, label: c.label }))}
                        />
                      </div>

                      <div>
                        <label className={LABEL_CLASS}>{isAr ? 'الشارة (اختياري)' : 'Badge (optional)'}</label>
                        <input
                          className={INPUT_CLASS}
                          value={item.badge ?? ''}
                          onChange={(e) => {
                            const next = [...t.products.items]
                            next[idx] = { ...item, badge: e.target.value }
                            updateLangSection('products', { ...t.products, items: next })
                          }}
                        />
                      </div>

                      <div>
                        <label className={LABEL_CLASS}>{isAr ? 'السعر' : 'Price'}</label>
                        <input
                          type="number"
                          className={INPUT_CLASS}
                          value={item.price}
                          onChange={(e) => {
                            const next = [...t.products.items]
                            next[idx] = { ...item, price: Number(e.target.value) || 0 }
                            updateLangSection('products', { ...t.products, items: next })
                          }}
                        />
                      </div>

                      <div>
                        <label className={LABEL_CLASS}>
                          {isAr ? 'السعر قبل الخصم (اختياري)' : 'Original Price (optional)'}
                        </label>
                        <input
                          type="number"
                          className={INPUT_CLASS}
                          value={item.originalPrice ?? ''}
                          onChange={(e) => {
                            const val = e.target.value ? Number(e.target.value) : undefined
                            const next = [...t.products.items]
                            next[idx] = { ...item, originalPrice: val }
                            updateLangSection('products', { ...t.products, items: next })
                          }}
                        />
                      </div>

                      <div>
                        <label className={LABEL_CLASS}>{isAr ? 'العملة' : 'Currency'}</label>
                        <input
                          className={INPUT_CLASS}
                          value={item.currency}
                          onChange={(e) => {
                            const next = [...t.products.items]
                            next[idx] = { ...item, currency: e.target.value }
                            updateLangSection('products', { ...t.products, items: next })
                          }}
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={LABEL_CLASS}>{isAr ? 'رابط الصورة أو رفع صورة' : 'Image URL or Upload'}</label>
                        <div className="flex gap-2">
                          <input
                            className={INPUT_CLASS}
                            value={item.image}
                            onChange={(e) => {
                              const next = [...t.products.items]
                              next[idx] = { ...item, image: e.target.value }
                              updateLangSection('products', { ...t.products, items: next })
                            }}
                          />
                          <label className="px-3.5 py-2.5 rounded-xl bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200/80 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 text-xs font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer shrink-0 flex items-center gap-1.5">
                            <Upload className="w-3.5 h-3.5" />
                            <span>{isAr ? 'رفع' : 'Upload'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleImageUpload(e, (url) => {
                                  const next = [...t.products.items]
                                  next[idx] = { ...item, image: url }
                                  updateLangSection('products', { ...t.products, items: next })
                                })
                              }
                            />
                          </label>
                        </div>
                      </div>

                      <div>
                        <label className={LABEL_CLASS}>{isAr ? 'المواصفات المختصرة' : 'Specs'}</label>
                        <input
                          className={INPUT_CLASS}
                          value={item.specs}
                          onChange={(e) => {
                            const next = [...t.products.items]
                            next[idx] = { ...item, specs: e.target.value }
                            updateLangSection('products', { ...t.products, items: next })
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <label className={LABEL_CLASS}>{isAr ? 'وصف المنتج' : 'Description'}</label>
                      <textarea
                        className={TEXTAREA_CLASS}
                        value={item.description}
                        onChange={(e) => {
                          const next = [...t.products.items]
                          next[idx] = { ...item, description: e.target.value }
                          updateLangSection('products', { ...t.products, items: next })
                        }}
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 items-center">
                      <div>
                        <label className={LABEL_CLASS}>
                          {isAr ? 'المميزات (مفصولة بفاصلة)' : 'Features (comma-separated)'}
                        </label>
                        <input
                          className={INPUT_CLASS}
                          value={(item.features ?? []).join(', ')}
                          onChange={(e) => {
                            const next = [...t.products.items]
                            next[idx] = {
                              ...item,
                              features: e.target.value
                                .split(',')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            }
                            updateLangSection('products', { ...t.products, items: next })
                          }}
                        />
                      </div>

                      <label className="inline-flex items-center gap-2.5 text-sm font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer pt-5">
                        <input
                          type="checkbox"
                          checked={item.inStock}
                          onChange={(e) => {
                            const next = [...t.products.items]
                            next[idx] = { ...item, inStock: e.target.checked }
                            updateLangSection('products', { ...t.products, items: next })
                          }}
                          className="w-4 h-4 accent-[#FF6B00]"
                        />
                        <span>{isAr ? 'المنتج متوفر في المخزون' : 'Product In Stock'}</span>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ACADEMY */}
          {activeTab === 'academy' && (
            <section className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 sm:p-7 space-y-6">
              <h2 className="text-xl font-extrabold text-zinc-950 dark:text-white">
                {isAr ? `الأكاديمية والدورات (${editLang.toUpperCase()})` : `Academy & Courses (${editLang.toUpperCase()})`}
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'العنوان الفرعي الصغير' : 'Eyebrow'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.academy.eyebrow}
                    onChange={(e) =>
                      updateLangSection('academy', { ...t.academy, eyebrow: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'العنوان الرئيسي' : 'Title'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.academy.title}
                    onChange={(e) =>
                      updateLangSection('academy', { ...t.academy, title: e.target.value })
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL_CLASS}>{isAr ? 'الوصف' : 'Subtitle'}</label>
                  <textarea
                    className={TEXTAREA_CLASS}
                    value={t.academy.subtitle}
                    onChange={(e) =>
                      updateLangSection('academy', { ...t.academy, subtitle: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-200 dark:border-white/10 grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'شارة الدورة المميزة' : 'Flagship Badge'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.academy.featuredBadge}
                    onChange={(e) =>
                      updateLangSection('academy', { ...t.academy, featuredBadge: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'نص زر التسجيل' : 'Enroll CTA'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.academy.cta}
                    onChange={(e) =>
                      updateLangSection('academy', { ...t.academy, cta: e.target.value })
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL_CLASS}>{isAr ? 'عنوان الدورة المميزة' : 'Flagship Course Title'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.academy.featuredTitle}
                    onChange={(e) =>
                      updateLangSection('academy', { ...t.academy, featuredTitle: e.target.value })
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL_CLASS}>{isAr ? 'وصف الدورة المميزة' : 'Flagship Course Description'}</label>
                  <textarea
                    className={TEXTAREA_CLASS}
                    value={t.academy.featuredDesc}
                    onChange={(e) =>
                      updateLangSection('academy', { ...t.academy, featuredDesc: e.target.value })
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <SectionLinkInput
                    isAr={isAr}
                    customSections={customSections}
                    label={
                      isAr
                        ? 'توجيه زر التسجيل (اتركه فارغاً لفتح واتساب تلقائياً)'
                        : 'Enroll Button Forward (leave empty for WhatsApp)'
                    }
                    value={t.academy.ctaUrl ?? ''}
                    onChange={(val) =>
                      updateLangSection('academy', { ...t.academy, ctaUrl: val })
                    }
                    placeholder="#contact or https://..."
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-200 dark:border-white/10 space-y-3">
                <h3 className="text-sm font-bold text-zinc-950 dark:text-white">
                  {isAr ? 'أبرز تفاصيل الدورة' : 'Course Highlights'}
                </h3>
                <div className="grid sm:grid-cols-3 gap-3">
                  {t.academy.highlights.map((h, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 space-y-2">
                      <input
                        className={INPUT_CLASS}
                        placeholder="Label"
                        value={h.label}
                        onChange={(e) => {
                          const next = [...t.academy.highlights]
                          next[idx] = { ...next[idx], label: e.target.value }
                          updateLangSection('academy', { ...t.academy, highlights: next })
                        }}
                      />
                      <input
                        className={INPUT_CLASS}
                        placeholder="Value"
                        value={h.value}
                        onChange={(e) => {
                          const next = [...t.academy.highlights]
                          next[idx] = { ...next[idx], value: e.target.value }
                          updateLangSection('academy', { ...t.academy, highlights: next })
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-200 dark:border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-zinc-950 dark:text-white">
                    {isAr ? 'المسارات الأخرى' : 'Other Tracks'}
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      updateLangSection('academy', {
                        ...t.academy,
                        otherTracks: [
                          ...t.academy.otherTracks,
                          { title: isAr ? 'مسار جديد' : 'New Track', desc: '' },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#FF6B00]/15 text-[#FF8A33] hover:bg-[#FF6B00] hover:text-white cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إضافة مسار' : 'Add Track'}</span>
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  {t.academy.otherTracks.map((track, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#FF8A33]">#{idx + 1}</span>
                        <button
                          type="button"
                          onClick={() => {
                            const next = t.academy.otherTracks.filter((_, i) => i !== idx)
                            updateLangSection('academy', { ...t.academy, otherTracks: next })
                          }}
                          className="text-zinc-500 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <input
                        className={INPUT_CLASS}
                        value={track.title}
                        onChange={(e) => {
                          const next = [...t.academy.otherTracks]
                          next[idx] = { ...next[idx], title: e.target.value }
                          updateLangSection('academy', { ...t.academy, otherTracks: next })
                        }}
                      />
                      <textarea
                        className={TEXTAREA_CLASS}
                        value={track.desc}
                        onChange={(e) => {
                          const next = [...t.academy.otherTracks]
                          next[idx] = { ...next[idx], desc: e.target.value }
                          updateLangSection('academy', { ...t.academy, otherTracks: next })
                        }}
                      />
                      <SectionLinkInput
                        isAr={isAr}
                        customSections={customSections}
                        label={isAr ? 'توجيه عند الضغط (قسم أو رابط)' : 'Forward on Click (Section or URL)'}
                        value={track.linkUrl ?? ''}
                        onChange={(val) => {
                          const next = [...t.academy.otherTracks]
                          next[idx] = { ...next[idx], linkUrl: val }
                          updateLangSection('academy', { ...t.academy, otherTracks: next })
                        }}
                        placeholder="#contact or https://..."
                      />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* PROCESS */}
          {activeTab === 'process' && (
            <section className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 sm:p-7 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-extrabold text-zinc-950 dark:text-white">
                  {isAr ? `آلية العمل (${editLang.toUpperCase()})` : `Process (${editLang.toUpperCase()})`}
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    updateLangSection('process', {
                      ...t.process,
                      steps: [
                        ...t.process.steps,
                        {
                          num: String(t.process.steps.length + 1).padStart(2, '0'),
                          title: isAr ? 'خطوة جديدة' : 'New Step',
                          desc: '',
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#FF6B00] hover:bg-[#FF8A33] text-white cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isAr ? 'إضافة خطوة' : 'Add Step'}</span>
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'العنوان الفرعي الصغير' : 'Eyebrow'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.process.eyebrow}
                    onChange={(e) =>
                      updateLangSection('process', { ...t.process, eyebrow: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'العنوان الرئيسي' : 'Title'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.process.title}
                    onChange={(e) =>
                      updateLangSection('process', { ...t.process, title: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-zinc-200 dark:border-white/10">
                {t.process.steps.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        className="w-16 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 text-xs font-black text-[#E05D00] dark:text-[#FF8A33]"
                        value={step.num}
                        onChange={(e) => {
                          const next = [...t.process.steps]
                          next[idx] = { ...next[idx], num: e.target.value }
                          updateLangSection('process', { ...t.process, steps: next })
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = t.process.steps.filter((_, i) => i !== idx)
                          updateLangSection('process', { ...t.process, steps: next })
                        }}
                        className="text-zinc-500 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <input
                      className={INPUT_CLASS}
                      value={step.title}
                      onChange={(e) => {
                        const next = [...t.process.steps]
                        next[idx] = { ...next[idx], title: e.target.value }
                        updateLangSection('process', { ...t.process, steps: next })
                      }}
                    />
                    <textarea
                      className={TEXTAREA_CLASS}
                      value={step.desc}
                      onChange={(e) => {
                        const next = [...t.process.steps]
                        next[idx] = { ...next[idx], desc: e.target.value }
                        updateLangSection('process', { ...t.process, steps: next })
                      }}
                    />
                    <SectionLinkInput
                      isAr={isAr}
                      customSections={customSections}
                      label={isAr ? 'توجيه عند الضغط (قسم أو رابط)' : 'Forward on Click (Section or URL)'}
                      value={step.linkUrl ?? ''}
                      onChange={(val) => {
                        const next = [...t.process.steps]
                        next[idx] = { ...next[idx], linkUrl: val }
                        updateLangSection('process', { ...t.process, steps: next })
                      }}
                      placeholder="#contact or https://..."
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* CONTACT & FOOTER */}
          {activeTab === 'contact' && (
            <section className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 sm:p-7 space-y-6">
              <h2 className="text-xl font-extrabold text-zinc-950 dark:text-white">
                {isAr ? `التواصل والتذييل (${editLang.toUpperCase()})` : `Contact & Footer (${editLang.toUpperCase()})`}
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'العنوان الفرعي الصغير' : 'Eyebrow'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.contact.eyebrow}
                    onChange={(e) =>
                      updateLangSection('contact', { ...t.contact, eyebrow: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'العنوان الرئيسي' : 'Title'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.contact.title}
                    onChange={(e) =>
                      updateLangSection('contact', { ...t.contact, title: e.target.value })
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL_CLASS}>{isAr ? 'الوصف' : 'Subtitle'}</label>
                  <textarea
                    className={TEXTAREA_CLASS}
                    value={t.contact.subtitle}
                    onChange={(e) =>
                      updateLangSection('contact', { ...t.contact, subtitle: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'العنوان / الموقع' : 'Studio Location Value'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.contact.locationValue}
                    onChange={(e) =>
                      updateLangSection('contact', { ...t.contact, locationValue: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'نص زر الإرسال' : 'Form Submit Button'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.contact.form.submit}
                    onChange={(e) =>
                      updateLangSection('contact', {
                        ...t.contact,
                        form: { ...t.contact.form, submit: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL_CLASS}>
                    {isAr ? 'خيارات الخدمات في النموذج (كل سطر خيار)' : 'Form Services List (one per line)'}
                  </label>
                  <textarea
                    className={TEXTAREA_CLASS}
                    rows={5}
                    value={t.contact.form.servicesList.join('\n')}
                    onChange={(e) =>
                      updateLangSection('contact', {
                        ...t.contact,
                        form: {
                          ...t.contact.form,
                          servicesList: e.target.value
                            .split('\n')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        },
                      })
                    }
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-200 dark:border-white/10 grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'شعار التذييل' : 'Footer Tagline'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.footer.tagline}
                    onChange={(e) =>
                      updateLangSection('footer', { ...t.footer, tagline: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>{isAr ? 'حقوق النشر' : 'Footer Rights'}</label>
                  <input
                    className={INPUT_CLASS}
                    value={t.footer.rights}
                    onChange={(e) =>
                      updateLangSection('footer', { ...t.footer, rights: e.target.value })
                    }
                  />
                </div>
              </div>
            </section>
          )}

          {/* CUSTOM SECTION EDITOR */}
          {activeCustomSection && (
            <section className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 sm:p-7 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold text-zinc-950 dark:text-white">
                    {isAr
                      ? `تعديل القسم المخصص (${editLang.toUpperCase()})`
                      : `Edit Custom Section (${editLang.toUpperCase()})`}
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    {isAr
                      ? 'يمكنك تحريك هذا القسم لأعلى أو لأسفل أو إخفاؤه من القائمة الجانبية.'
                      : 'Reorder or hide this section anytime from the left sidebar.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => deleteCustomSection(activeCustomSection.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-700 dark:text-red-300 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>{isAr ? 'حذف القسم' : 'Delete Section'}</span>
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>
                    {isAr ? 'العنوان الفرعي الصغير (Eyebrow)' : 'Eyebrow'}
                  </label>
                  <input
                    className={INPUT_CLASS}
                    value={activeCustomSection.eyebrow}
                    onChange={(e) =>
                      updateCustomSection(activeCustomSection.id, { eyebrow: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>
                    {isAr ? 'تصميم القسم (Layout)' : 'Section Layout'}
                  </label>
                  <AdminSelect
                    value={activeCustomSection.layout}
                    options={[
                      { value: 'image-right', label: isAr ? 'نص مع صورة (يمين/يسار)' : 'Text + Image (Side)', dotClass: 'bg-[#FF6B00]' },
                      { value: 'image-left', label: isAr ? 'صورة أولاً مع نص' : 'Image First + Text', dotClass: 'bg-sky-400' },
                      { value: 'banner', label: isAr ? 'بانر عريض مع خلفية' : 'Full-Width Hero Banner', dotClass: 'bg-purple-400' },
                      { value: 'text-only', label: isAr ? 'نص فقط (وسط الصفحة)' : 'Centered Text Only', dotClass: 'bg-emerald-400' },
                    ]}
                    onChange={(val) =>
                      updateCustomSection(activeCustomSection.id, {
                        layout: val as CustomSection['layout'],
                      })
                    }
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={LABEL_CLASS}>
                    {isAr ? 'العنوان الرئيسي' : 'Main Title'}
                  </label>
                  <input
                    className={INPUT_CLASS}
                    value={activeCustomSection.title}
                    onChange={(e) =>
                      updateCustomSection(activeCustomSection.id, { title: e.target.value })
                    }
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={LABEL_CLASS}>
                    {isAr ? 'العنوان الثانوي' : 'Subtitle'}
                  </label>
                  <input
                    className={INPUT_CLASS}
                    value={activeCustomSection.subtitle}
                    onChange={(e) =>
                      updateCustomSection(activeCustomSection.id, { subtitle: e.target.value })
                    }
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={LABEL_CLASS}>
                    {isAr ? 'محتوى القسم' : 'Body Content'}
                  </label>
                  <textarea
                    className={TEXTAREA_CLASS}
                    rows={5}
                    value={activeCustomSection.body}
                    onChange={(e) =>
                      updateCustomSection(activeCustomSection.id, { body: e.target.value })
                    }
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={LABEL_CLASS}>
                    {isAr ? 'صورة القسم (رابط أو رفع صورة)' : 'Section Image (URL or Upload)'}
                  </label>
                  <div className="flex gap-2">
                    <input
                      dir="ltr"
                      className={INPUT_CLASS}
                      value={activeCustomSection.image}
                      onChange={(e) =>
                        updateCustomSection(activeCustomSection.id, { image: e.target.value })
                      }
                    />
                    <label className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200/80 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 text-xs font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer">
                      <Upload className="w-3.5 h-3.5 text-[#FF6B00]" />
                      <span>{isAr ? 'رفع' : 'Upload'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleImageUpload(e, (url) =>
                            updateCustomSection(activeCustomSection.id, { image: url })
                          )
                        }
                      />
                    </label>
                  </div>
                  {activeCustomSection.image && (
                    <img
                      src={activeCustomSection.image}
                      alt={activeCustomSection.title}
                      className="mt-3 h-36 rounded-2xl object-cover border border-zinc-200 dark:border-white/10"
                    />
                  )}
                </div>

                <div>
                  <label className={LABEL_CLASS}>
                    {isAr ? 'نص الزر (اختياري)' : 'CTA Button Text (Optional)'}
                  </label>
                  <input
                    className={INPUT_CLASS}
                    value={activeCustomSection.ctaText}
                    onChange={(e) =>
                      updateCustomSection(activeCustomSection.id, { ctaText: e.target.value })
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <SectionLinkInput
                    isAr={isAr}
                    customSections={customSections}
                    label={
                      isAr
                        ? 'توجيه الزر (اختر قسماً أو ضع رابطاً)'
                        : 'CTA Forward (Pick a Section or URL)'
                    }
                    value={activeCustomSection.ctaUrl}
                    onChange={(val) =>
                      updateCustomSection(activeCustomSection.id, { ctaUrl: val })
                    }
                    placeholder="#contact or https://..."
                  />
                </div>
              </div>
            </section>
          )}

          {/* WHATSAPP & OWN AI */}
          {activeTab === 'whatsapp' && (
            <WhatsAppAdminTab uiLang={uiLang} onToast={showToast} />
          )}

          {/* AI TRAINING */}
          {activeTab === 'training' && (
            <AiTrainingTab uiLang={uiLang} onToast={showToast} />
          )}

          {/* COURSE REGISTRATIONS */}
          {activeTab === 'registrations' && (
            <RegistrationsAdminTab uiLang={uiLang} onToast={showToast} />
          )}

          {/* SETTINGS: BACKUP & PASSCODE */}
          {activeTab === 'settings' && (
            <section className="space-y-6">
              <div className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 sm:p-7 space-y-4">
                <h2 className="text-xl font-extrabold text-zinc-950 dark:text-white">
                  {isAr ? 'النسخ الاحتياطي واستعادة المحتوى' : 'Backup & Restore Content'}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                  {isAr
                    ? 'يمكنك تصدير جميع تعديلاتك كملف JSON أو استيرادها لاحقاً، أو استعادة المحتوى الافتراضي.'
                    : 'Export your edits as a JSON backup file, import a previously saved backup, or reset everything to defaults.'}
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200/80 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-white cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-[#FF6B00]" />
                    <span>{isAr ? 'تصدير JSON' : 'Export JSON'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => importInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200/80 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-white cursor-pointer"
                  >
                    <Upload className="w-4 h-4 text-[#FF6B00]" />
                    <span>{isAr ? 'استيراد JSON' : 'Import JSON'}</span>
                  </button>
                  <input
                    ref={importInputRef}
                    type="file"
                    accept="application/json"
                    className="hidden"
                    onChange={handleImportJson}
                  />

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-700 dark:text-red-300 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{isAr ? 'استعادة الافتراضي' : 'Reset to Defaults'}</span>
                  </button>
                </div>
              </div>

              <div className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 sm:p-7 space-y-4">
                <h2 className="text-xl font-extrabold text-zinc-950 dark:text-white">
                  {isAr ? 'تغيير رمز الدخول المحلي' : 'Change Local Admin Passcode'}
                </h2>
                <div className="grid sm:grid-cols-2 gap-4 max-w-xl">
                  <div>
                    <label className={LABEL_CLASS}>
                      {isAr ? 'الرمز الحالي' : 'Current Passcode'}
                    </label>
                    <input
                      type="password"
                      className={INPUT_CLASS}
                      value={currentPass}
                      onChange={(e) => setCurrentPass(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>
                      {isAr ? 'الرمز الجديد' : 'New Passcode'}
                    </label>
                    <input
                      type="password"
                      className={INPUT_CLASS}
                      value={newPass}
                      onChange={(e) => setNewPass(e.target.value)}
                    />
                  </div>
                </div>
                {passMsg && (
                  <p className={`text-xs font-semibold ${passMsg.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                    {passMsg.text}
                  </p>
                )}
                <button
                  type="button"
                  onClick={handlePasscodeChange}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-[#FF6B00] hover:bg-[#FF8A33] text-white cursor-pointer"
                >
                  <span>{isAr ? 'تحديث الرمز' : 'Update Passcode'}</span>
                </button>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  )
}
