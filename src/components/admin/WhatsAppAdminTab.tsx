import { useEffect, useState } from 'react'
import {
  QrCode,
  Bot,
  Wifi,
  WifiOff,
  Loader2,
  Save,
  Send,
  RefreshCw,
  Trash2,
  Power,
  Unplug,
  AlertCircle,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react'
import {
  apiWhatsappStatus,
  apiWhatsappConnect,
  apiWhatsappDisconnect,
  apiWhatsappGetConfig,
  apiWhatsappSaveConfig,
  apiWhatsappTestAi,
  apiWhatsappGetLogs,
  apiWhatsappClearLogs,
  type WhatsappStatusResponse,
  type WhatsappAiConfigData,
  type WhatsappLogItem,
  type AiApiFormat,
} from '../../lib/api'
import type { Lang } from '../../data/content'
import { AdminSelect } from './AdminSelect'

interface WhatsAppAdminTabProps {
  uiLang: Lang
  onToast: (msg: string) => void
}

const INPUT_CLASS =
  'w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 focus:border-[#FF6B00] focus:outline-none text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 transition-colors'
const TEXTAREA_CLASS = `${INPUT_CLASS} resize-y min-h-[110px]`
const LABEL_CLASS = 'block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5'

export function WhatsAppAdminTab({ uiLang, onToast }: WhatsAppAdminTabProps) {
  const isAr = uiLang === 'ar'

  const [waStatus, setWaStatus] = useState<WhatsappStatusResponse>({
    status: 'disconnected',
    qrDataUrl: null,
    connectedPhone: null,
    connectedName: null,
    lastError: null,
  })
  const [connectingBtn, setConnectingBtn] = useState(false)

  const [config, setConfig] = useState<WhatsappAiConfigData | null>(null)
  const [savingConfig, setSavingConfig] = useState(false)

  const [testPrompt, setTestPrompt] = useState('')
  const [testingAi, setTestingAi] = useState(false)
  const [testResult, setTestResult] = useState<{
    ok: boolean
    text: string
    latencyMs?: number
  } | null>(null)

  const [logs, setLogs] = useState<WhatsappLogItem[]>([])
  const [loadingLogs, setLoadingLogs] = useState(false)

  const loadAll = async () => {
    try {
      const [statusRes, cfgRes, logsRes] = await Promise.all([
        apiWhatsappStatus(),
        apiWhatsappGetConfig(),
        apiWhatsappGetLogs(),
      ])
      setWaStatus(statusRes)
      setConfig(cfgRes)
      setLogs(logsRes)
    } catch {
      // handled gracefully in UI
    }
  }

  useEffect(() => {
    loadAll()
  }, [])

  // Auto-poll status while connecting or waiting for QR scan
  useEffect(() => {
    if (waStatus.status !== 'connecting' && waStatus.status !== 'qr') return
    const timer = setInterval(async () => {
      try {
        const next = await apiWhatsappStatus()
        setWaStatus(next)
      } catch {
        // ignore transient poll error
      }
    }, 2500)
    return () => clearInterval(timer)
  }, [waStatus.status])

  const handleConnect = async () => {
    setConnectingBtn(true)
    try {
      const res = await apiWhatsappConnect()
      setWaStatus(res)
    } catch {
      onToast(isAr ? 'فشل بدء الاتصال بواتساب.' : 'Failed to initiate WhatsApp connection.')
    } finally {
      setConnectingBtn(false)
    }
  }

  const handleDisconnect = async (logout: boolean) => {
    setConnectingBtn(true)
    try {
      const res = await apiWhatsappDisconnect(logout)
      setWaStatus(res)
      onToast(
        logout
          ? isAr
            ? 'تم إلغاء ربط حساب واتساب.'
            : 'WhatsApp account unlinked.'
          : isAr
          ? 'تم قطع الاتصال مؤقتاً.'
          : 'WhatsApp disconnected.'
      )
    } catch {
      onToast(isAr ? 'حدث خطأ أثناء قطع الاتصال.' : 'Failed to disconnect.')
    } finally {
      setConnectingBtn(false)
    }
  }

  const handleSaveConfig = async () => {
    if (!config) return
    setSavingConfig(true)
    try {
      const saved = await apiWhatsappSaveConfig(config)
      setConfig(saved)
      onToast(
        isAr
          ? 'تم حفظ إعدادات الذكاء الاصطناعي في PostgreSQL!'
          : 'WhatsApp AI settings saved to PostgreSQL!'
      )
    } catch {
      onToast(isAr ? 'فشل حفظ الإعدادات.' : 'Failed to save AI settings.')
    } finally {
      setSavingConfig(false)
    }
  }

  const handleTestAi = async () => {
    if (!testPrompt.trim()) return
    setTestingAi(true)
    setTestResult(null)
    try {
      if (config) {
        await apiWhatsappSaveConfig(config)
      }
      const res = await apiWhatsappTestAi(testPrompt)
      setTestResult({ ok: true, text: res.reply, latencyMs: res.latencyMs })
    } catch (err) {
      setTestResult({
        ok: false,
        text:
          err instanceof Error
            ? err.message
            : isAr
            ? 'تعذر الاتصال بخادم الذكاء الاصطناعي.'
            : 'Could not reach your AI endpoint.',
      })
    } finally {
      setTestingAi(false)
    }
  }

  const handleRefreshLogs = async () => {
    setLoadingLogs(true)
    try {
      setLogs(await apiWhatsappGetLogs())
    } finally {
      setLoadingLogs(false)
    }
  }

  const handleClearLogs = async () => {
    await apiWhatsappClearLogs()
    setLogs([])
    onToast(isAr ? 'تم مسح السجل.' : 'Logs cleared.')
  }

  const statusBadge = {
    connected: {
      label: isAr ? 'متصل' : 'Connected',
      cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
      icon: Wifi,
    },
    qr: {
      label: isAr ? 'بانتظار مسح QR' : 'Scan QR Code',
      cls: 'bg-[#FF6B00]/15 text-[#E05D00] dark:text-[#FF8A33] border-[#FF6B00]/30',
      icon: QrCode,
    },
    connecting: {
      label: isAr ? 'جاري الاتصال...' : 'Connecting...',
      cls: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
      icon: Loader2,
    },
    disconnected: {
      label: isAr ? 'غير متصل' : 'Disconnected',
      cls: 'bg-zinc-200/80 dark:bg-zinc-500/15 text-zinc-600 dark:text-zinc-400 border-zinc-300 dark:border-white/10',
      icon: WifiOff,
    },
  }[waStatus.status]

  const StatusIcon = statusBadge.icon

  return (
    <div className="space-y-6">
      {/* CARD 1: WHATSAPP QR LINK */}
      <section className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-xl font-extrabold text-zinc-950 dark:text-white">
                {isAr ? 'ربط واتساب (QR Code)' : 'Link WhatsApp (QR Code)'}
              </h2>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${statusBadge.cls}`}
              >
                <StatusIcon
                  className={`w-3.5 h-3.5 ${
                    waStatus.status === 'connecting' ? 'animate-spin' : ''
                  }`}
                />
                <span>{statusBadge.label}</span>
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              {isAr
                ? 'امسح رمز QR من تطبيق واتساب على هاتفك (الأجهزة المرتبطة) لتفعيل الرد التلقائي بالذكاء الاصطناعي.'
                : 'Scan the QR code from WhatsApp on your phone (Linked Devices) to connect your number.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {waStatus.status !== 'connected' ? (
              <button
                type="button"
                disabled={connectingBtn}
                onClick={handleConnect}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#FF6B00] hover:bg-[#FF8A33] text-white shadow-lg shadow-[#FF6B00]/25 disabled:opacity-60 cursor-pointer"
              >
                {connectingBtn ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <QrCode className="w-4 h-4" />
                )}
                <span>
                  {waStatus.status === 'qr'
                    ? isAr
                      ? 'تحديث رمز QR'
                      : 'Refresh QR'
                    : isAr
                    ? 'إنشاء رمز QR للربط'
                    : 'Generate QR Code'}
                </span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  disabled={connectingBtn}
                  onClick={() => handleDisconnect(false)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200/80 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-200 cursor-pointer"
                >
                  <Power className="w-3.5 h-3.5" />
                  <span>{isAr ? 'إيقاف مؤقت' : 'Disconnect'}</span>
                </button>
                <button
                  type="button"
                  disabled={connectingBtn}
                  onClick={() => handleDisconnect(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-700 dark:text-red-300 cursor-pointer"
                >
                  <Unplug className="w-3.5 h-3.5" />
                  <span>{isAr ? 'إلغاء ربط الجهاز' : 'Unlink Device'}</span>
                </button>
              </>
            )}
          </div>
        </div>

        {waStatus.lastError && (
          <div className="flex items-center gap-2 p-3.5 rounded-2xl bg-red-500/10 border border-red-500/30 text-xs text-red-700 dark:text-red-300">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{waStatus.lastError}</span>
          </div>
        )}

        {waStatus.status === 'qr' && waStatus.qrDataUrl && (
          <div className="flex flex-col sm:flex-row items-center gap-6 p-5 rounded-2xl bg-zinc-50 dark:bg-[#09090B] border border-[#FF6B00]/30">
            <div className="p-3 rounded-2xl bg-white shadow-xl border border-zinc-200 dark:border-transparent shrink-0">
              <img
                src={waStatus.qrDataUrl}
                alt="WhatsApp Link QR Code"
                className="w-56 h-56 block"
              />
            </div>
            <div className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                {isAr ? 'خطوات ربط واتساب:' : 'How to link your WhatsApp:'}
              </h3>
              <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                <li>{isAr ? 'افتح تطبيق واتساب على هاتفك.' : 'Open WhatsApp on your phone.'}</li>
                <li>
                  {isAr
                    ? 'اذهب إلى الإعدادات ← الأجهزة المرتبطة ← ربط جهاز.'
                    : 'Go to Settings → Linked Devices → Link a Device.'}
                </li>
                <li>
                  {isAr
                    ? 'وجّه الكاميرا نحو رمز QR الظاهر هنا.'
                    : 'Point your camera at the QR code shown here.'}
                </li>
              </ol>
            </div>
          </div>
        )}

        {waStatus.status === 'connected' && (
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div>
              <div className="text-sm font-bold text-zinc-950 dark:text-white">
                {isAr ? 'واتساب متصل وجاهز!' : 'WhatsApp Connected & Active!'}
              </div>
              <div className="text-xs text-emerald-700 dark:text-emerald-200/80" dir="ltr">
                {waStatus.connectedName ? `${waStatus.connectedName} • ` : ''}
                {waStatus.connectedPhone ? `+${waStatus.connectedPhone}` : ''}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* CARD 2: OWN AI CONFIGURATION */}
      {config && (
        <section className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Bot className="w-5 h-5 text-[#FF6B00]" />
              <div>
                <h2 className="text-xl font-extrabold text-zinc-950 dark:text-white">
                  {isAr ? 'إعدادات الذكاء الاصطناعي الخاص بك (Own AI)' : 'Your Own AI Configuration'}
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {isAr
                    ? 'اربط خادم الذكاء الاصطناعي الخاص بك (Ollama, LM Studio, vLLM أو Webhook مخصص).'
                    : 'Connect your own AI server (Ollama, LM Studio, vLLM, OpenAI-compatible, or custom webhook).'}
                </p>
              </div>
            </div>

            <button
              type="button"
              disabled={savingConfig}
              onClick={handleSaveConfig}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#FF6B00] hover:bg-[#FF8A33] text-white shadow-lg shadow-[#FF6B00]/25 disabled:opacity-60 cursor-pointer"
            >
              {savingConfig ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              <span>{isAr ? 'حفظ إعدادات AI' : 'Save AI Settings'}</span>
            </button>
          </div>

          {/* Enable Toggle */}
          <label className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 cursor-pointer">
            <div>
              <div className="text-sm font-bold text-zinc-950 dark:text-white">
                {isAr ? 'تفعيل الرد التلقائي بالذكاء الاصطناعي' : 'Enable AI Auto-Reply on WhatsApp'}
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                {isAr
                  ? 'عند التفعيل، سيقوم الذكاء الاصطناعي بالرد تلقائياً على رسائل واتساب الواردة.'
                  : 'When enabled, incoming WhatsApp messages will automatically be answered by your AI.'}
              </div>
            </div>
            <input
              type="checkbox"
              checked={config.enabled}
              onChange={(e) => setConfig({ ...config, enabled: e.target.checked })}
              className="w-5 h-5 accent-[#FF6B00] cursor-pointer"
            />
          </label>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLASS}>
                {isAr ? 'نوع واجهة الذكاء الاصطناعي (API Format)' : 'AI API Format'}
              </label>
              <AdminSelect
                value={config.aiFormat}
                onChange={(val) => setConfig({ ...config, aiFormat: val as AiApiFormat })}
                options={[
                  {
                    value: 'ollama',
                    label: 'Ollama Native (/api/chat)',
                    dotClass: 'bg-[#FF6B00]',
                  },
                  {
                    value: 'openai_compatible',
                    label: 'OpenAI-Compatible (/v1/chat/completions)',
                    dotClass: 'bg-emerald-400',
                  },
                  {
                    value: 'custom_webhook',
                    label: 'Custom Webhook (POST JSON → { reply })',
                    dotClass: 'bg-sky-400',
                  },
                ]}
              />
            </div>

            <div>
              <label className={LABEL_CLASS}>
                {isAr ? 'اسم الموديل (Model Name)' : 'Model Name'}
              </label>
              <input
                dir="ltr"
                className={INPUT_CLASS}
                placeholder="e.g. llama3.2, qwen2.5, mistral"
                value={config.aiModel}
                onChange={(e) => setConfig({ ...config, aiModel: e.target.value })}
              />
            </div>

            <div className="sm:col-span-2">
              <label className={LABEL_CLASS}>
                {isAr ? 'رابط خادم الذكاء الاصطناعي (AI Endpoint URL)' : 'AI Endpoint URL'}
              </label>
              <input
                dir="ltr"
                className={INPUT_CLASS}
                placeholder="http://localhost:11434/v1/chat/completions"
                value={config.aiEndpoint}
                onChange={(e) => setConfig({ ...config, aiEndpoint: e.target.value })}
              />
            </div>

            <div>
              <label className={LABEL_CLASS}>
                {isAr ? 'مفتاح API (اختياري)' : 'API Key / Bearer Token (Optional)'}
              </label>
              <input
                dir="ltr"
                type="password"
                className={INPUT_CLASS}
                placeholder="Leave empty for local Ollama/LM Studio"
                value={config.aiApiKey}
                onChange={(e) => setConfig({ ...config, aiApiKey: e.target.value })}
              />
            </div>

            <div>
              <label className={LABEL_CLASS}>
                {isAr ? 'عدد رسائل الذاكرة لكل محادثة' : 'Conversation Memory (turns)'}
              </label>
              <input
                type="number"
                min={0}
                max={20}
                className={INPUT_CLASS}
                value={config.maxHistoryMessages}
                onChange={(e) =>
                  setConfig({ ...config, maxHistoryMessages: Number(e.target.value) || 0 })
                }
              />
            </div>

            <div className="sm:col-span-2">
              <label className={LABEL_CLASS}>
                {isAr ? 'تعليمات المساعد (System Prompt)' : 'System Prompt (AI Instructions)'}
              </label>
              <textarea
                className={TEXTAREA_CLASS}
                rows={5}
                value={config.systemPrompt}
                onChange={(e) => setConfig({ ...config, systemPrompt: e.target.value })}
              />
            </div>

            <div className="sm:col-span-2">
              <label className={LABEL_CLASS}>
                {isAr
                  ? 'رسالة احتياطية عند تعطل الذكاء الاصطناعي (اختياري)'
                  : 'Fallback Message if AI is Unreachable (Optional)'}
              </label>
              <input
                className={INPUT_CLASS}
                placeholder={
                  isAr
                    ? 'مثال: شكراً لتواصلك مع مون ميديا، سيتواصل معك فريقنا قريباً.'
                    : 'e.g. Thanks for messaging Moon Media! Our team will reply shortly.'
                }
                value={config.fallbackMessage}
                onChange={(e) => setConfig({ ...config, fallbackMessage: e.target.value })}
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300 cursor-pointer">
            <input
              type="checkbox"
              checked={config.replyToGroups}
              onChange={(e) => setConfig({ ...config, replyToGroups: e.target.checked })}
              className="w-4 h-4 accent-[#FF6B00] cursor-pointer"
            />
            <span>
              {isAr
                ? 'السماح بالرد داخل المجموعات (Groups) — يوصى بإبقائه مغلقاً'
                : 'Allow auto-replies in WhatsApp Groups (recommended: off)'}
            </span>
          </label>
        </section>
      )}

      {/* CARD 3: TEST OWN AI */}
      <section className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 sm:p-7 space-y-4">
        <h3 className="text-lg font-extrabold text-zinc-950 dark:text-white">
          {isAr ? 'اختبار الذكاء الاصطناعي الخاص بك' : 'Test Your Own AI Endpoint'}
        </h3>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            className={INPUT_CLASS}
            value={testPrompt}
            onChange={(e) => setTestPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleTestAi()
            }}
            placeholder={
              isAr
                ? 'اكتب رسالة تجريبية مثل: مرحباً، شو خدماتكم في مون ميديا؟'
                : 'Type a sample WhatsApp message, e.g. Hi, what services do you offer?'
            }
          />
          <button
            type="button"
            disabled={testingAi || !testPrompt.trim()}
            onClick={handleTestAi}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-[#FF6B00] hover:bg-[#FF8A33] text-white disabled:opacity-50 cursor-pointer"
          >
            {testingAi ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            <span>{isAr ? 'اختبار الرد' : 'Test AI'}</span>
          </button>
        </div>

        {testResult && (
          <div
            className={`p-4 rounded-2xl border text-sm whitespace-pre-wrap ${
              testResult.ok
                ? 'bg-zinc-50 dark:bg-[#09090B] border-emerald-500/30 text-zinc-800 dark:text-zinc-200'
                : 'bg-red-500/10 border-red-500/30 text-red-700 dark:text-red-300'
            }`}
          >
            {testResult.ok && testResult.latencyMs !== undefined && (
              <div className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 mb-1.5">
                {isAr ? `رد الذكاء الاصطناعي (${testResult.latencyMs}ms):` : `AI Reply (${testResult.latencyMs}ms):`}
              </div>
            )}
            {testResult.text}
          </div>
        )}
      </section>

      {/* CARD 4: RECENT LOGS */}
      <section className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 sm:p-7 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#FF6B00]" />
            <h3 className="text-lg font-extrabold text-zinc-950 dark:text-white">
              {isAr ? 'سجل ردود واتساب الأخيرة' : 'Recent WhatsApp AI Logs'}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRefreshLogs}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200/80 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-200 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingLogs ? 'animate-spin' : ''}`} />
              <span>{isAr ? 'تحديث' : 'Refresh'}</span>
            </button>
            {logs.length > 0 && (
              <button
                type="button"
                onClick={handleClearLogs}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-700 dark:text-red-300 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{isAr ? 'مسح' : 'Clear'}</span>
              </button>
            )}
          </div>
        </div>

        {logs.length === 0 ? (
          <p className="text-xs text-zinc-500 py-4 text-center">
            {isAr
              ? 'لا توجد رسائل مسجلة بعد. عند ربط واتساب وتفعيل الذكاء الاصطناعي ستظهر المحادثات هنا.'
              : 'No WhatsApp messages logged yet. Incoming AI replies will appear here.'}
          </p>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {logs.map((log) => (
              <div
                key={log.id}
                className="p-4 rounded-2xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-zinc-950 dark:text-white">
                    {log.senderName || log.senderJid}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      log.status === 'replied'
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : log.status === 'error'
                        ? 'bg-red-500/15 text-red-700 dark:text-red-300'
                        : 'bg-zinc-200 dark:bg-zinc-500/15 text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    {log.status}
                  </span>
                </div>
                <div className="text-zinc-700 dark:text-zinc-300">
                  <span className="text-zinc-500">{isAr ? 'العميل: ' : 'User: '}</span>
                  {log.incomingMessage}
                </div>
                {log.aiReply && (
                  <div className="text-[#E05D00] dark:text-[#FF8A33]">
                    <span className="text-zinc-500">{isAr ? 'الرد: ' : 'AI: '}</span>
                    {log.aiReply}
                  </div>
                )}
                {log.errorMessage && (
                  <div className="text-red-600 dark:text-red-400">{log.errorMessage}</div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
