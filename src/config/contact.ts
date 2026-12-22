/**
 * Centralized Contact, Telegram & Google Sheets Dispatch Utility
 *
 * - Runs Google Sheets + Telegram in parallel (Promise.allSettled) for minimum latency.
 * - Strict input sanitization, length capping, offline guard, and anti-spam cooldown.
 * - HTML parse_mode with escaping so special chars (_, *, [, ]) never break delivery.
 */

export const DEFAULT_GOOGLE_SHEET_WEBAPP_URL =
  import.meta.env.VITE_GOOGLE_SHEET_WEBAPP_URL ||
  'https://script.google.com/macros/s/AKfycbyTuAV4RXuA9PR-H8OtkIN5nITB8QCCB-sGgPcxZqm-v_adpkyuKds_tsz91nYD1igl/exec';

export const DEFAULT_TELEGRAM_BOT_TOKEN =
  import.meta.env.VITE_TELEGRAM_BOT_TOKEN || '';

export const DEFAULT_TELEGRAM_CHAT_ID =
  import.meta.env.VITE_TELEGRAM_CHAT_ID || '-5122008731';

const RATE_LIMIT_KEY = 'monix_last_inquiry_ts';
const RATE_LIMIT_COOLDOWN_MS = 12_000;
const REQUEST_TIMEOUT_MS = 10_000;

export function escapeHtml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanText(val: string | undefined, maxLen: number): string {
  if (!val) return '';
  return String(val)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

export function getCooldownRemainingSec(): number {
  try {
    const last = Number(localStorage.getItem(RATE_LIMIT_KEY) || '0');
    if (!last) return 0;
    const diff = RATE_LIMIT_COOLDOWN_MS - (Date.now() - last);
    return diff > 0 ? Math.ceil(diff / 1000) : 0;
  } catch {
    return 0;
  }
}

function markSubmittedNow() {
  try {
    localStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
  } catch {}
}

async function fetchWithTimeout(
  url: string,
  options: RequestInit,
  timeoutMs = REQUEST_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export interface InquiryDispatchPayload {
  ticketId: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  category: string;
  budget?: string;
  message: string;
  source: string;
}

export interface DispatchResult {
  sheetSent: boolean;
  telegramSent: boolean;
  telegramError?: string;
  offline?: boolean;
  rateLimitedSec?: number;
  elapsedMs?: number;
}

export async function dispatchInquiry(
  payload: InquiryDispatchPayload
): Promise<DispatchResult> {
  const startedAt = performance.now();

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return {
      sheetSent: false,
      telegramSent: false,
      offline: true,
      telegramError: 'Please connect your internet.',
      elapsedMs: Math.round(performance.now() - startedAt),
    };
  }

  const cooldown = getCooldownRemainingSec();
  if (cooldown > 0) {
    return {
      sheetSent: false,
      telegramSent: false,
      rateLimitedSec: cooldown,
      telegramError: `Please wait ${cooldown}s before sending another enquiry.`,
      elapsedMs: Math.round(performance.now() - startedAt),
    };
  }

  const ticketId = cleanText(payload.ticketId, 32);
  const name = cleanText(payload.name, 100);
  const email = cleanText(payload.email, 160);
  const phone = cleanText(payload.phone, 32);
  const company = cleanText(payload.company, 120);
  const category = cleanText(payload.category, 80) || 'General Inquiry';
  const budget = cleanText(payload.budget, 100);
  const message = cleanText(payload.message, 1500);
  const source = cleanText(payload.source, 80) || 'Website';

  const timestamp = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
  });

  // Prepare Google Sheets payload
  const sheetBody = JSON.stringify({
    inquiryId: ticketId,
    timestamp,
    submittedAt: new Date().toISOString(),
    fullName: name,
    name,
    email,
    phone: phone || 'Not provided',
    company,
    service: category,
    programType: category,
    program: category,
    budget,
    dynamicVal: budget,
    message,
    sourcePage: source,
    source,
    url:
      typeof window !== 'undefined'
        ? window.location.origin + window.location.pathname
        : 'https://monix-softwaresolutions.web.app',
  });

  // 1. Google Sheets Promise
  const sheetTask = async (): Promise<boolean> => {
    try {
      await fetchWithTimeout(DEFAULT_GOOGLE_SHEET_WEBAPP_URL, {
        method: 'POST',
        mode: 'no-cors',
        referrerPolicy: 'no-referrer',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: sheetBody,
        keepalive: true,
      });
      return true;
    } catch {
      return false;
    }
  };

  // 2. Telegram Promise (runs concurrently — zero sequential wait!)
  const telegramTask = async (): Promise<{ ok: boolean; error?: string }> => {
    if (!DEFAULT_TELEGRAM_BOT_TOKEN) {
      return { ok: false, error: 'Bot token not configured' };
    }
    try {
      const htmlText = [
        `<b>⚡ NEW MONIX INQUIRY</b>`,
        `━━━━━━━━━━━━━━━━━━`,
        `<b>Ticket:</b> <code>${escapeHtml(ticketId)}</code>`,
        `<b>Category:</b> ${escapeHtml(category)}`,
        `<b>Name:</b> ${escapeHtml(name)}`,
        `<b>Email:</b> ${escapeHtml(email)}`,
        phone ? `<b>Phone:</b> ${escapeHtml(phone)}` : '',
        company ? `<b>Company:</b> ${escapeHtml(company)}` : '',
        budget ? `<b>Budget:</b> ${escapeHtml(budget)}` : '',
        `<b>Source:</b> ${escapeHtml(source)}`,
        `<b>Time (IST):</b> ${escapeHtml(timestamp)}`,
        `<b>Message:</b>\n${escapeHtml(message)}`,
        `━━━━━━━━━━━━━━━━━━`,
      ]
        .filter(Boolean)
        .join('\n');

      const tgRes = await fetchWithTimeout(
        `https://api.telegram.org/bot${DEFAULT_TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: 'POST',
          referrerPolicy: 'no-referrer',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: DEFAULT_TELEGRAM_CHAT_ID,
            text: htmlText,
            parse_mode: 'HTML',
            disable_web_page_preview: true,
          }),
        }
      );

      const tgData = await tgRes.json().catch(() => null);
      if (tgRes.ok && tgData?.ok) {
        return { ok: true };
      }
      return { ok: false, error: tgData?.description || `HTTP ${tgRes.status}` };
    } catch (err: any) {
      return {
        ok: false,
        error: err?.name === 'AbortError' ? 'Request timed out' : err?.message || 'Network error',
      };
    }
  };

  // Run BOTH in parallel for maximum speed!
  const [sheetOutcome, tgOutcome] = await Promise.allSettled([sheetTask(), telegramTask()]);

  const sheetSent = sheetOutcome.status === 'fulfilled' && sheetOutcome.value;
  const tgVal =
    tgOutcome.status === 'fulfilled'
      ? tgOutcome.value
      : { ok: false, error: 'Network error' };

  if (sheetSent || tgVal.ok) {
    markSubmittedNow();
  }

  return {
    sheetSent,
    telegramSent: tgVal.ok,
    telegramError: tgVal.error,
    elapsedMs: Math.round(performance.now() - startedAt),
  };
}
