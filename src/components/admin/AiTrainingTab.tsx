import { useEffect, useState } from 'react'
import {
  Brain,
  Plus,
  Trash2,
  Send,
  Loader2,
  Sparkles,
  Check,
  Pencil,
  X,
} from 'lucide-react'
import {
  apiFetchTraining,
  apiCreateTraining,
  apiUpdateTraining,
  apiDeleteTraining,
  apiWhatsappTestAi,
  type AiTrainingItemData,
  type TrainingCategory,
} from '../../lib/api'
import type { Lang } from '../../data/content'
import { AdminSelect, type SelectOption } from './AdminSelect'

interface AiTrainingTabProps {
  uiLang: Lang
  onToast: (msg: string) => void
}

const INPUT_CLASS =
  'w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 focus:border-[#FF6B00] focus:outline-none text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 transition-colors'
const TEXTAREA_CLASS = `${INPUT_CLASS} resize-y min-h-[84px]`
const LABEL_CLASS = 'block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5'

const CATEGORY_META: Record<
  TrainingCategory,
  { labelAr: string; labelEn: string; cls: string }
> = {
  qa: {
    labelAr: 'سؤال وجواب',
    labelEn: 'Q&A',
    cls: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
  },
  pricing: {
    labelAr: 'أسعار وباقات',
    labelEn: 'Pricing',
    cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  },
  course: {
    labelAr: 'دورات',
    labelEn: 'Courses',
    cls: 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30',
  },
  offer: {
    labelAr: 'عروض',
    labelEn: 'Offers',
    cls: 'bg-[#FF6B00]/15 text-[#E05D00] dark:text-[#FF8A33] border-[#FF6B00]/30',
  },
  policy: {
    labelAr: 'سياسات وقواعد',
    labelEn: 'Policies',
    cls: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
  },
}

const QUICK_TEMPLATES: {
  labelAr: string
  labelEn: string
  category: TrainingCategory
  question: string
  answer: string
}[] = [
  {
    labelAr: 'سعر دورة التصوير',
    labelEn: 'Course Price',
    category: 'pricing',
    question: 'كم سعر دورة التصوير والمونتاج بالموبايل؟',
    answer: 'سعر الدورة هو ___ شيكل شاملة 26 ساعة تدريبية عملية لمدة شهر كامل.',
  },
  {
    labelAr: 'ساعات العمل',
    labelEn: 'Working Hours',
    category: 'policy',
    question: 'ما هي ساعات العمل والموقع؟',
    answer: 'نعمل من السبت إلى الخميس من الساعة 10 صباحاً حتى 6 مساءً في الخليل - الجلدة.',
  },
  {
    labelAr: 'باقة تصوير الريلز',
    labelEn: 'Reels Package',
    category: 'offer',
    question: 'ما هي باقة تصوير الريلز التجارية؟',
    answer: 'باقة الريلز تشمل تصوير ومونتاج ___ فيديوهات شهرياً بإضاءة استوديو احترافية.',
  },
  {
    labelAr: 'سياسة العربون والحجز',
    labelEn: 'Booking Deposit',
    category: 'policy',
    question: 'كيف يتم تثبيت حجز تصوير الأفراح أو المشاريع؟',
    answer: 'لتثبيت الموعد يتم دفع عربون 30% من قيمة الباقة قبل موعد التصوير.',
  },
]

export function AiTrainingTab({ uiLang, onToast }: AiTrainingTabProps) {
  const isAr = uiLang === 'ar'
  const [items, setItems] = useState<AiTrainingItemData[]>([])
  const [loading, setLoading] = useState(true)
  const [filterCat, setFilterCat] = useState<'all' | TrainingCategory>('all')

  // Add form
  const [category, setCategory] = useState<TrainingCategory>('qa')
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [saving, setSaving] = useState(false)

  // Inline edit
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editDraft, setEditDraft] = useState<{
    category: TrainingCategory
    question: string
    answer: string
  } | null>(null)

  // Live training tester
  const [testMsg, setTestMsg] = useState('')
  const [testing, setTesting] = useState(false)
  const [testReply, setTestReply] = useState<{ ok: boolean; text: string; ms?: number } | null>(
    null
  )

  const load = async () => {
    setLoading(true)
    try {
      setItems(await apiFetchTraining())
    } catch {
      onToast(isAr ? 'تعذر تحميل بيانات تدريب AI.' : 'Failed to load AI training items.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleAdd = async () => {
    if (!question.trim() || !answer.trim()) return
    setSaving(true)
    try {
      const created = await apiCreateTraining({ category, question, answer })
      setItems((prev) => [created, ...prev])
      setQuestion('')
      setAnswer('')
      onToast(
        isAr
          ? 'تم تدريب الذكاء الاصطناعي على المعلومة الجديدة فوراً!'
          : 'AI trained with the new knowledge!'
      )
    } catch {
      onToast(isAr ? 'فشل حفظ المعلومة.' : 'Failed to add training item.')
    } finally {
      setSaving(false)
    }
  }

  const handleToggleEnabled = async (item: AiTrainingItemData) => {
    try {
      const updated = await apiUpdateTraining(item.id, { enabled: !item.enabled })
      setItems((prev) => prev.map((x) => (x.id === item.id ? updated : x)))
    } catch {
      onToast(isAr ? 'فشل تحديث الحالة.' : 'Failed to toggle item.')
    }
  }

  const handleSaveEdit = async (id: number) => {
    if (!editDraft || !editDraft.question.trim() || !editDraft.answer.trim()) return
    try {
      const updated = await apiUpdateTraining(id, editDraft)
      setItems((prev) => prev.map((x) => (x.id === id ? updated : x)))
      setEditingId(null)
      setEditDraft(null)
      onToast(isAr ? 'تم تحديث معلومة التدريب.' : 'Training item updated.')
    } catch {
      onToast(isAr ? 'فشل التحديث.' : 'Failed to update item.')
    }
  }

  const handleDelete = async (id: number) => {
    try {
      await apiDeleteTraining(id)
      setItems((prev) => prev.filter((x) => x.id !== id))
      onToast(isAr ? 'تم حذف المعلومة.' : 'Training item removed.')
    } catch {
      onToast(isAr ? 'فشل الحذف.' : 'Failed to delete item.')
    }
  }

  const handleTest = async () => {
    if (!testMsg.trim()) return
    setTesting(true)
    setTestReply(null)
    try {
      const res = await apiWhatsappTestAi(testMsg)
      setTestReply({ ok: true, text: res.reply, ms: res.latencyMs })
    } catch (err) {
      setTestReply({
        ok: false,
        text: err instanceof Error ? err.message : 'Test failed',
      })
    } finally {
      setTesting(false)
    }
  }

  const filtered =
    filterCat === 'all' ? items : items.filter((i) => i.category === filterCat)
  const activeCount = items.filter((i) => i.enabled).length

  const categoryOptions: SelectOption<TrainingCategory>[] = [
    { value: 'qa', label: isAr ? 'سؤال وجواب' : 'Q&A', dotClass: 'bg-sky-400' },
    { value: 'pricing', label: isAr ? 'أسعار وباقات' : 'Pricing', dotClass: 'bg-emerald-400' },
    { value: 'course', label: isAr ? 'دورات' : 'Courses', dotClass: 'bg-purple-400' },
    { value: 'offer', label: isAr ? 'عروض' : 'Offers', dotClass: 'bg-[#FF6B00]' },
    { value: 'policy', label: isAr ? 'سياسات وقواعد' : 'Policies', dotClass: 'bg-amber-400' },
  ]

  return (
    <div className="space-y-6">
      {/* CARD 1: ADD KNOWLEDGE TO TRAIN AI */}
      <section className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FF6B00]/15 border border-[#FF6B00]/30 text-[#FF6B00] flex items-center justify-center">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-zinc-950 dark:text-white">
                {isAr ? 'تدريب الذكاء الاصطناعي (قاعدة المعرفة)' : 'Train Your AI (Knowledge Base)'}
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {isAr
                  ? `أضف الأسعار، العروض، الأسئلة الشائعة، وقواعد الرد — يلتزم بها الذكاء الاصطناعي فوراً (${activeCount} معلومة مفعّلة).`
                  : `Add prices, offers, FAQs, and rules — your WhatsApp AI learns and uses them immediately (${activeCount} active).`}
              </p>
            </div>
          </div>
        </div>

        {/* Quick starter templates */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-[#FF6B00]" />
            <span>{isAr ? 'قوالب سريعة:' : 'Quick templates:'}</span>
          </span>
          {QUICK_TEMPLATES.map((tpl) => (
            <button
              key={tpl.labelEn}
              type="button"
              onClick={() => {
                setCategory(tpl.category)
                setQuestion(tpl.question)
                setAnswer(tpl.answer)
              }}
              className="px-3 py-1 rounded-full text-xs font-semibold bg-zinc-100 dark:bg-white/5 hover:bg-[#FF6B00]/15 dark:hover:bg-[#FF6B00]/20 hover:text-[#E05D00] dark:hover:text-[#FF8A33] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/10 transition-colors cursor-pointer"
            >
              + {isAr ? tpl.labelAr : tpl.labelEn}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className={LABEL_CLASS}>{isAr ? 'التصنيف' : 'Category'}</label>
            <AdminSelect
              value={category}
              options={categoryOptions}
              onChange={setCategory}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={LABEL_CLASS}>
              {isAr ? 'السؤال أو الموضوع (مثال: كم سعر دورة التصوير؟)' : 'Question or Topic'}
            </label>
            <input
              className={INPUT_CLASS}
              placeholder={
                isAr
                  ? 'اكتب السؤال الذي يسأله العميل أو عنوان المعلومة...'
                  : 'e.g. How much is the mobile video course?'
              }
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
          </div>
          <div className="sm:col-span-3">
            <label className={LABEL_CLASS}>
              {isAr ? 'الإجابة أو المعلومة المعتمدة التي يجب أن يرد بها AI' : 'Approved Answer / Fact'}
            </label>
            <textarea
              className={TEXTAREA_CLASS}
              placeholder={
                isAr
                  ? 'اكتب الإجابة الدقيقة أو السعر أو التفاصيل التي سيلتزم بها الذكاء الاصطناعي...'
                  : 'Write the exact answer, price, or policy the AI should use...'
              }
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            disabled={saving || !question.trim() || !answer.trim()}
            onClick={handleAdd}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#FF6B00] hover:bg-[#FF8A33] text-white shadow-lg shadow-[#FF6B00]/25 disabled:opacity-50 cursor-pointer"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
            <span>{isAr ? 'إضافة لتدريب AI' : 'Add to AI Training'}</span>
          </button>
        </div>
      </section>

      {/* CARD 2: TRAINED KNOWLEDGE LIST */}
      <section className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-extrabold text-zinc-950 dark:text-white">
            {isAr ? `المعلومات المدرّب عليها (${items.length})` : `Trained Knowledge (${items.length})`}
          </h3>

          <div className="flex flex-wrap gap-1.5">
            {(['all', 'qa', 'pricing', 'course', 'offer', 'policy'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilterCat(cat)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  filterCat === cat
                    ? 'bg-[#FF6B00] text-white'
                    : 'bg-zinc-100 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white border border-zinc-200 dark:border-white/10'
                }`}
              >
                {cat === 'all'
                  ? isAr
                    ? 'الكل'
                    : 'All'
                  : isAr
                  ? CATEGORY_META[cat].labelAr
                  : CATEGORY_META[cat].labelEn}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="py-8 text-center text-xs text-zinc-500">
            {isAr ? 'جاري التحميل...' : 'Loading...'}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-10 text-center rounded-2xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/5 text-xs text-zinc-500">
            {isAr
              ? 'لا توجد معلومات تدريبية بعد. أضف أول سؤال وجواب أو سعر من الأعلى ليبدأ الذكاء الاصطناعي باستخدامه فوراً.'
              : 'No training items yet. Add your first Q&A, price, or offer above.'}
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((item) => {
              const meta = CATEGORY_META[item.category] ?? CATEGORY_META.qa
              const isEditing = editingId === item.id && editDraft
              return (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl bg-zinc-50 dark:bg-[#09090B] border transition-colors ${
                    item.enabled ? 'border-zinc-200 dark:border-white/10' : 'border-zinc-200/70 dark:border-white/5 opacity-60'
                  }`}
                >
                  {isEditing ? (
                    <div className="space-y-3">
                      <div className="grid sm:grid-cols-3 gap-3">
                        <AdminSelect
                          value={editDraft.category}
                          options={categoryOptions}
                          onChange={(val) =>
                            setEditDraft({
                              ...editDraft,
                              category: val,
                            })
                          }
                        />
                        <input
                          className={`${INPUT_CLASS} sm:col-span-2`}
                          value={editDraft.question}
                          onChange={(e) =>
                            setEditDraft({ ...editDraft, question: e.target.value })
                          }
                        />
                      </div>
                      <textarea
                        className={TEXTAREA_CLASS}
                        value={editDraft.answer}
                        onChange={(e) =>
                          setEditDraft({ ...editDraft, answer: e.target.value })
                        }
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(null)
                            setEditDraft(null)
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs bg-zinc-200/80 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>{isAr ? 'إلغاء' : 'Cancel'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSaveEdit(item.id)}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#FF6B00] text-white cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{isAr ? 'حفظ' : 'Save'}</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${meta.cls}`}
                          >
                            {isAr ? meta.labelAr : meta.labelEn}
                          </span>
                          <span className="text-sm font-bold text-zinc-950 dark:text-white">{item.question}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-line">
                          {item.answer}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleToggleEnabled(item)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                            item.enabled
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                              : 'bg-zinc-200/80 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 border-zinc-300 dark:border-white/10'
                          }`}
                        >
                          {item.enabled
                            ? isAr
                              ? 'مفعّل'
                              : 'Active'
                            : isAr
                            ? 'متوقف'
                            : 'Paused'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(item.id)
                            setEditDraft({
                              category: item.category,
                              question: item.question,
                              answer: item.answer,
                            })
                          }}
                          className="p-2 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-200/70 dark:hover:bg-white/10 cursor-pointer"
                          title={isAr ? 'تعديل' : 'Edit'}
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          className="p-2 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-500/10 cursor-pointer"
                          title={isAr ? 'حذف' : 'Delete'}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </section>

      {/* CARD 3: TEST WHAT AI LEARNED */}
      <section className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 sm:p-7 space-y-4">
        <h3 className="text-lg font-extrabold text-zinc-950 dark:text-white">
          {isAr ? 'اختبر ما تعلّمه الذكاء الاصطناعي' : 'Test What Your AI Learned'}
        </h3>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            className={INPUT_CLASS}
            value={testMsg}
            onChange={(e) => setTestMsg(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleTest()
            }}
            placeholder={
              isAr
                ? 'اسأل الذكاء الاصطناعي عن المعلومة التي أضفتها للتو...'
                : 'Ask your AI about the fact or price you just trained...'
            }
          />
          <button
            type="button"
            disabled={testing || !testMsg.trim()}
            onClick={handleTest}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-[#FF6B00] hover:bg-[#FF8A33] text-white disabled:opacity-50 cursor-pointer"
          >
            {testing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            <span>{isAr ? 'اختبار' : 'Test'}</span>
          </button>
        </div>

        {testReply && (
          <div
            className={`p-4 rounded-2xl border text-sm whitespace-pre-wrap ${
              testReply.ok
                ? 'bg-zinc-50 dark:bg-[#09090B] border-emerald-500/30 text-zinc-800 dark:text-zinc-200'
                : 'bg-red-500/10 border-red-500/30 text-red-700 dark:text-red-300'
            }`}
          >
            {testReply.ok && testReply.ms !== undefined && (
              <div className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                {isAr ? `رد الذكاء الاصطناعي (${testReply.ms}ms):` : `AI Reply (${testReply.ms}ms):`}
              </div>
            )}
            {testReply.text}
          </div>
        )}
      </section>
    </div>
  )
}
