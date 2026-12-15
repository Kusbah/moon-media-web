import type { SiteData } from '../context/ContentContext'

const TOKEN_STORAGE_KEY = 'moon_media_admin_jwt'

export function getAuthToken(): string | null {
  try {
    return sessionStorage.getItem(TOKEN_STORAGE_KEY)
  } catch {
    return null
  }
}

export function setAuthToken(token: string | null) {
  try {
    if (token) {
      sessionStorage.setItem(TOKEN_STORAGE_KEY, token)
    } else {
      sessionStorage.removeItem(TOKEN_STORAGE_KEY)
    }
  } catch {
    // ignore storage errors
  }
}

function authHeaders(extra: Record<string, string> = {}): Record<string, string> {
  const token = getAuthToken()
  return token ? { ...extra, Authorization: `Bearer ${token}` } : extra
}

export async function apiLogin(passcode: string): Promise<string> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ passcode }),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.message || 'Invalid passcode')
  }
  const data = (await res.json()) as { accessToken: string }
  setAuthToken(data.accessToken)
  return data.accessToken
}

export async function apiVerifySession(): Promise<boolean> {
  const token = getAuthToken()
  if (!token) return false
  try {
    const res = await fetch('/api/auth/me', { headers: authHeaders() })
    if (!res.ok) {
      setAuthToken(null)
      return false
    }
    return true
  } catch {
    return false
  }
}

export async function apiChangePasscode(
  currentPasscode: string,
  newPasscode: string
): Promise<void> {
  const res = await fetch('/api/auth/passcode', {
    method: 'PUT',
    headers: authHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({ currentPasscode, newPasscode }),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.message || 'Failed to update passcode')
  }
}

export async function apiFetchContent(): Promise<{
  hasCustomContent: boolean
  data: Partial<SiteData> | null
  updatedAt: string | null
}> {
  const res = await fetch('/api/content')
  if (!res.ok) {
    throw new Error('Failed to load site content from API')
  }
  return res.json()
}

export async function apiSaveContent(data: SiteData): Promise<{ updatedAt: string }> {
  const res = await fetch('/api/content', {
    method: 'PUT',
    headers: authHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(data),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.message || 'Failed to save content')
  }
  return res.json()
}

export async function apiResetContent(): Promise<void> {
  const res = await fetch('/api/content', {
    method: 'DELETE',
    headers: authHeaders(),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.message || 'Failed to reset content')
  }
}

export async function apiUploadImage(file: File): Promise<string> {
  const form = new FormData()
  form.append('file', file)
  const res = await fetch('/api/uploads', {
    method: 'POST',
    headers: authHeaders(),
    body: form,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.message || 'Image upload failed')
  }
  const data = (await res.json()) as { url: string }
  return data.url
}

export type WhatsappConnectionStatus =
  | 'disconnected'
  | 'connecting'
  | 'qr'
  | 'connected'

export type AiApiFormat = 'openai_compatible' | 'ollama' | 'custom_webhook'

export interface WhatsappStatusResponse {
  status: WhatsappConnectionStatus
  qrDataUrl: string | null
  connectedPhone: string | null
  connectedName: string | null
  lastError: string | null
}

export interface WhatsappAiConfigData {
  enabled: boolean
  aiFormat: AiApiFormat
  aiEndpoint: string
  aiModel: string
  aiApiKey: string
  systemPrompt: string
  replyToGroups: boolean
  maxHistoryMessages: number
  fallbackMessage: string
  updatedAt?: string
}

export interface WhatsappLogItem {
  id: number
  senderJid: string
  senderName: string
  incomingMessage: string
  aiReply: string
  status: 'replied' | 'skipped' | 'error'
  errorMessage: string
  createdAt: string
}

export async function apiWhatsappStatus(): Promise<WhatsappStatusResponse> {
  const res = await fetch('/api/whatsapp/status', { headers: authHeaders() })
  if (!res.ok) throw new Error('Failed to fetch WhatsApp status')
  return res.json()
}

export async function apiWhatsappConnect(): Promise<WhatsappStatusResponse> {
  const res = await fetch('/api/whatsapp/connect', {
    method: 'POST',
    headers: authHeaders(),
  })
  if (!res.ok) throw new Error('Failed to start WhatsApp connection')
  return res.json()
}

export async function apiWhatsappDisconnect(logout = false): Promise<WhatsappStatusResponse> {
  const res = await fetch('/api/whatsapp/disconnect', {
    method: 'POST',
    headers: authHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({ logout }),
  })
  if (!res.ok) throw new Error('Failed to disconnect WhatsApp')
  return res.json()
}

export async function apiWhatsappGetConfig(): Promise<WhatsappAiConfigData> {
  const res = await fetch('/api/whatsapp/config', { headers: authHeaders() })
  if (!res.ok) throw new Error('Failed to load WhatsApp AI config')
  return res.json()
}

export async function apiWhatsappSaveConfig(
  payload: Partial<WhatsappAiConfigData>
): Promise<WhatsappAiConfigData> {
  const res = await fetch('/api/whatsapp/config', {
    method: 'PUT',
    headers: authHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Failed to save WhatsApp AI config')
  return res.json()
}

export async function apiWhatsappTestAi(message: string): Promise<{
  ok: boolean
  reply: string
  latencyMs: number
}> {
  const res = await fetch('/api/whatsapp/test-ai', {
    method: 'POST',
    headers: authHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({ message }),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.message || 'AI test failed')
  }
  return res.json()
}

export async function apiWhatsappGetLogs(): Promise<WhatsappLogItem[]> {
  const res = await fetch('/api/whatsapp/logs', { headers: authHeaders() })
  if (!res.ok) throw new Error('Failed to load WhatsApp logs')
  return res.json()
}

export async function apiWhatsappClearLogs(): Promise<void> {
  const res = await fetch('/api/whatsapp/logs', {
    method: 'DELETE',
    headers: authHeaders(),
  })
  if (!res.ok) throw new Error('Failed to clear logs')
}

export type RegistrationStatus = 'new' | 'contacted' | 'confirmed' | 'cancelled'

export interface CourseRegistrationItem {
  id: number
  studentName: string
  phone: string
  courseName: string
  preferredSchedule: string
  notes: string
  source: 'whatsapp' | 'website' | 'manual'
  status: RegistrationStatus
  createdAt: string
}

export async function apiFetchRegistrations(): Promise<CourseRegistrationItem[]> {
  const res = await fetch('/api/registrations', { headers: authHeaders() })
  if (!res.ok) throw new Error('Failed to load course registrations')
  return res.json()
}

export async function apiCreateRegistration(payload: {
  studentName: string
  phone?: string
  courseName: string
  preferredSchedule?: string
  notes?: string
}): Promise<CourseRegistrationItem> {
  const res = await fetch('/api/registrations', {
    method: 'POST',
    headers: authHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Failed to add registration')
  return res.json()
}

export async function apiUpdateRegistration(
  id: number,
  payload: { status?: RegistrationStatus; notes?: string }
): Promise<CourseRegistrationItem & { whatsappNotified?: boolean }> {
  const res = await fetch(`/api/registrations/${id}`, {
    method: 'PATCH',
    headers: authHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Failed to update registration')
  return res.json()
}

export async function apiDeleteRegistration(id: number): Promise<void> {
  const res = await fetch(`/api/registrations/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  })
  if (!res.ok) throw new Error('Failed to delete registration')
}

export type TrainingCategory = 'qa' | 'pricing' | 'course' | 'offer' | 'policy'

export interface AiTrainingItemData {
  id: number
  category: TrainingCategory
  question: string
  answer: string
  enabled: boolean
  updatedAt: string
}

export async function apiFetchTraining(): Promise<AiTrainingItemData[]> {
  const res = await fetch('/api/training', { headers: authHeaders() })
  if (!res.ok) throw new Error('Failed to load AI training items')
  return res.json()
}

export async function apiCreateTraining(payload: {
  category: TrainingCategory
  question: string
  answer: string
}): Promise<AiTrainingItemData> {
  const res = await fetch('/api/training', {
    method: 'POST',
    headers: authHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Failed to save training item')
  return res.json()
}

export async function apiUpdateTraining(
  id: number,
  payload: Partial<{
    category: TrainingCategory
    question: string
    answer: string
    enabled: boolean
  }>
): Promise<AiTrainingItemData> {
  const res = await fetch(`/api/training/${id}`, {
    method: 'PATCH',
    headers: authHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Failed to update training item')
  return res.json()
}

export async function apiDeleteTraining(id: number): Promise<void> {
  const res = await fetch(`/api/training/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  })
  if (!res.ok) throw new Error('Failed to delete training item')
}

export interface WebChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface RecommendedStoreProduct {
  id: string
  name: string
  price: number
  currency: string
  specs: string
  url: string
}

export interface WebChatResponse {
  ok: boolean
  reply: string
  registered?: boolean
  fallback?: boolean
  recommendedProducts?: RecommendedStoreProduct[]
  latencyMs?: number
}

export async function apiWebsiteChat(payload: {
  message: string
  history: WebChatMessage[]
  lang: 'ar' | 'en'
}): Promise<WebChatResponse> {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(
      err.message ||
        (payload.lang === 'ar'
          ? 'تعذر الاتصال بالمساعد الذكي حالياً، يرجى المحاولة مرة أخرى.'
          : 'Failed to get AI response. Please try again.')
    )
  }
  return res.json()
}
