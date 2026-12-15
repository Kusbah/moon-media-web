import { useEffect, useState } from 'react'
import {
  ClipboardList,
  RefreshCw,
  Trash2,
  Plus,
  Phone,
  Calendar,
  BookOpen,
  Download,
  UserCheck,
  Loader2,
} from 'lucide-react'
import {
  apiFetchRegistrations,
  apiCreateRegistration,
  apiUpdateRegistration,
  apiDeleteRegistration,
  type CourseRegistrationItem,
  type RegistrationStatus,
} from '../../lib/api'
import type { Lang } from '../../data/content'
import { AdminSelect, type SelectOption } from './AdminSelect'

interface RegistrationsAdminTabProps {
  uiLang: Lang
  onToast: (msg: string) => void
}

const INPUT_CLASS =
  'w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 focus:border-[#FF6B00] focus:outline-none text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 transition-colors'

const STATUS_META: Record<
  RegistrationStatus,
  { labelAr: string; labelEn: string; cls: string }
> = {
  new: {
    labelAr: 'جديد',
    labelEn: 'New',
    cls: 'bg-[#FF6B00]/15 text-[#E05D00] dark:text-[#FF8A33] border-[#FF6B00]/30',
  },
  contacted: {
    labelAr: 'تم التواصل',
    labelEn: 'Contacted',
    cls: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
  },
  confirmed: {
    labelAr: 'مؤكد',
    labelEn: 'Confirmed',
    cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  },
  cancelled: {
    labelAr: 'ملغي',
    labelEn: 'Cancelled',
    cls: 'bg-red-500/15 text-red-700 dark:text-red-300 border-red-500/30',
  },
}

export function RegistrationsAdminTab({ uiLang, onToast }: RegistrationsAdminTabProps) {
  const isAr = uiLang === 'ar'
  const [items, setItems] = useState<CourseRegistrationItem[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | RegistrationStatus>('all')
  const [showAdd, setShowAdd] = useState(false)
  const [savingAdd, setSavingAdd] = useState(false)
  const [form, setForm] = useState({
    studentName: '',
    phone: '',
    courseName: 'دورة التصوير الفوتوغرافي وتصوير الفيديو والمونتاج بالموبايل',
    preferredSchedule: '',
    notes: '',
  })

  const load = async () => {
    setLoading(true)
    try {
      setItems(await apiFetchRegistrations())
    } catch {
      onToast(isAr ? 'تعذر تحميل تسجيلات الدورات.' : 'Failed to load registrations.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleAdd = async () => {
    if (!form.studentName.trim() || !form.courseName.trim()) return
    setSavingAdd(true)
    try {
      const created = await apiCreateRegistration(form)
      setItems((prev) => [created, ...prev])
      setForm({
        studentName: '',
        phone: '',
        courseName: 'دورة التصوير الفوتوغرافي وتصوير الفيديو والمونتاج بالموبايل',
        preferredSchedule: '',
        notes: '',
      })
      setShowAdd(false)
      onToast(isAr ? 'تمت إضافة التسجيل بنجاح.' : 'Registration added.')
    } catch {
      onToast(isAr ? 'فشل إضافة التسجيل.' : 'Failed to add registration.')
    } finally {
      setSavingAdd(false)
    }
  }

  const handleStatusChange = async (id: number, status: RegistrationStatus) => {
    try {
      const updated = await apiUpdateRegistration(id, { status })
      setItems((prev) => prev.map((it) => (it.id === id ? updated : it)))
      if (status === 'confirmed') {
        onToast(
          updated.whatsappNotified
            ? isAr
              ? 'تم تأكيد التسجيل وإرسال رسالة التأكيد عبر واتساب!'
              : 'Confirmed & WhatsApp confirmation sent!'
            : isAr
            ? 'تم تأكيد التسجيل (واتساب غير متصل لإرسال الرسالة).'
            : 'Confirmed (WhatsApp not connected to send message).'
        )
      } else {
        onToast(isAr ? 'تم تحديث الحالة.' : 'Status updated.')
      }
    } catch {
      onToast(isAr ? 'فشل تحديث الحالة.' : 'Failed to update status.')
    }
  }

  const handleDelete = async (id: number) => {
    try {
      await apiDeleteRegistration(id)
      setItems((prev) => prev.filter((it) => it.id !== id))
      onToast(isAr ? 'تم حذف التسجيل.' : 'Registration removed.')
    } catch {
      onToast(isAr ? 'فشل حذف التسجيل.' : 'Failed to delete registration.')
    }
  }

  const handleExportCsv = () => {
    const header = ['ID', 'Student Name', 'Phone', 'Course', 'Preferred Schedule', 'Status', 'Source', 'Created At']
    const rows = items.map((r) => [
      r.id,
      r.studentName,
      r.phone,
      r.courseName,
      r.preferredSchedule,
      r.status,
      r.source,
      r.createdAt,
    ])
    const csv =
      '\uFEFF' +
      [header, ...rows]
        .map((row) => row.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
        .join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `moon-media-registrations-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const filtered = filter === 'all' ? items : items.filter((i) => i.status === filter)

  const statusOptions: SelectOption<RegistrationStatus>[] = [
    { value: 'new', label: isAr ? 'جديد' : 'New', dotClass: 'bg-[#FF6B00]' },
    { value: 'contacted', label: isAr ? 'تم التواصل' : 'Contacted', dotClass: 'bg-sky-400' },
    { value: 'confirmed', label: isAr ? 'مؤكد' : 'Confirmed', dotClass: 'bg-emerald-400' },
    { value: 'cancelled', label: isAr ? 'ملغي' : 'Cancelled', dotClass: 'bg-red-400' },
  ]

  return (
    <section className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 sm:p-7 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#FF6B00]/15 border border-[#FF6B00]/30 text-[#FF6B00] flex items-center justify-center">
            <ClipboardList className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-zinc-950 dark:text-white">
              {isAr ? 'تسجيلات الدورات التدريبية' : 'Course Registrations'}
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {isAr
                ? 'يتم حفظ أي عميل يكمل بيانات التسجيل عبر واتساب تلقائياً هنا في PostgreSQL.'
                : 'Students who complete registration on WhatsApp are saved here automatically in PostgreSQL.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAdd((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#FF6B00] hover:bg-[#FF8A33] text-white cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{isAr ? 'إضافة تسجيل يدوي' : 'Add Manually'}</span>
          </button>
          {items.length > 0 && (
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200/80 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-200 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>CSV</span>
            </button>
          )}
          <button
            type="button"
            onClick={load}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200/80 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-200 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>{isAr ? 'تحديث' : 'Refresh'}</span>
          </button>
        </div>
      </div>

      {/* Manual Add Form */}
      {showAdd && (
        <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-[#09090B] border border-[#FF6B00]/30 space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <input
              className={INPUT_CLASS}
              placeholder={isAr ? 'اسم المتدرب الكامل *' : 'Student Full Name *'}
              value={form.studentName}
              onChange={(e) => setForm({ ...form, studentName: e.target.value })}
            />
            <input
              dir="ltr"
              className={INPUT_CLASS}
              placeholder={isAr ? 'رقم الهاتف / واتساب' : 'Phone / WhatsApp'}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <input
              className={INPUT_CLASS}
              placeholder={isAr ? 'اسم الدورة *' : 'Course Name *'}
              value={form.courseName}
              onChange={(e) => setForm({ ...form, courseName: e.target.value })}
            />
            <input
              className={INPUT_CLASS}
              placeholder={isAr ? 'الموعد المفضل (اختياري)' : 'Preferred Schedule (optional)'}
              value={form.preferredSchedule}
              onChange={(e) => setForm({ ...form, preferredSchedule: e.target.value })}
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-200/80 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 cursor-pointer"
            >
              {isAr ? 'إلغاء' : 'Cancel'}
            </button>
            <button
              type="button"
              disabled={savingAdd || !form.studentName.trim()}
              onClick={handleAdd}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#FF6B00] hover:bg-[#FF8A33] text-white disabled:opacity-50 cursor-pointer"
            >
              {savingAdd && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>{isAr ? 'حفظ التسجيل' : 'Save Registration'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {(['all', 'new', 'contacted', 'confirmed', 'cancelled'] as const).map((st) => {
          const count = st === 'all' ? items.length : items.filter((i) => i.status === st).length
          const label =
            st === 'all'
              ? isAr
                ? 'الكل'
                : 'All'
              : isAr
              ? STATUS_META[st].labelAr
              : STATUS_META[st].labelEn
          return (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                filter === st
                  ? 'bg-[#FF6B00] text-white'
                  : 'bg-zinc-100 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/80 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10'
              }`}
            >
              {label} ({count})
            </button>
          )
        })}
      </div>

      {/* Registrations List */}
      {filtered.length === 0 ? (
        <div className="py-12 text-center rounded-2xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/5">
          <UserCheck className="w-8 h-8 text-zinc-400 dark:text-zinc-600 mx-auto mb-2" />
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {isAr
              ? 'لا توجد تسجيلات بعد. عندما يكمل عميل بياناته في واتساب لتسجيل دورة تصوير سيظهر هنا تلقائياً.'
              : 'No course registrations yet. Completed WhatsApp course registrations will appear here automatically.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((reg) => {
            const meta = STATUS_META[reg.status] ?? STATUS_META.new
            const waDigits = reg.phone.replace(/[^\d]/g, '')
            return (
              <div
                key={reg.id}
                className="p-4 sm:p-5 rounded-2xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-bold text-zinc-950 dark:text-white">{reg.studentName}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${meta.cls}`}
                    >
                      {isAr ? meta.labelAr : meta.labelEn}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-zinc-200/80 dark:bg-white/5 text-zinc-600 dark:text-zinc-400">
                      {reg.source === 'whatsapp' ? 'WhatsApp AI' : reg.source}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-700 dark:text-zinc-300">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#FF6B00]" />
                      <span>{reg.courseName}</span>
                    </span>
                    {reg.phone && (
                      <a
                        href={waDigits ? `https://wa.me/${waDigits}` : undefined}
                        target="_blank"
                        rel="noreferrer"
                        dir="ltr"
                        className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 hover:underline"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>+{waDigits || reg.phone}</span>
                      </a>
                    )}
                    {reg.preferredSchedule && (
                      <span className="inline-flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
                        <Calendar className="w-3.5 h-3.5 text-[#FF6B00]" />
                        <span>{reg.preferredSchedule}</span>
                      </span>
                    )}
                  </div>

                  {reg.notes && <p className="text-xs text-zinc-600 dark:text-zinc-400">{reg.notes}</p>}
                  <div className="text-[11px] text-zinc-500">
                    {new Date(reg.createdAt).toLocaleString(isAr ? 'ar-PS' : 'en-US')}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <AdminSelect
                    compact
                    className="min-w-[132px]"
                    value={reg.status}
                    options={statusOptions}
                    onChange={(val) => handleStatusChange(reg.id, val)}
                  />
                  <button
                    type="button"
                    onClick={() => handleDelete(reg.id)}
                    className="p-2 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                    title={isAr ? 'حذف' : 'Delete'}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
