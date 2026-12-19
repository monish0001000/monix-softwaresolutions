/**
 * Centralized Contact, Telegram & Google Sheets Dispatch Utility
 *
 * Uses HTML parse_mode with strict escaping so special characters (_, *, [, ])
 * in names, emails, or messages never break Telegram delivery.
 */

export const DEFAULT_GOOGLE_SHEET_WEBAPP_URL =
  import.meta.env.VITE_GOOGLE_SHEET_WEBAPP_URL ||
  'https://script.google.com/macros/s/AKfycbzB_OxIcpvXWgqw2hkoDc9u8mrROqsvgRURUhd1l-G5MMQ4n30fxt-ch7C_njXYrXgU1A/exec';

export const DEFAULT_TELEGRAM_BOT_TOKEN =
  import.meta.env.VITE_TELEGRAM_BOT_TOKEN || '';

export const DEFAULT_TELEGRAM_CHAT_ID =
  import.meta.env.VITE_TELEGRAM_CHAT_ID || '-1003676902980';

export function escapeHtml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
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
}

export async function dispatchInquiry(
  payload: InquiryDispatchPayload
): Promise<DispatchResult> {
  const timestamp = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
  });

  // 1. Dispatch to Google Sheets Apps Script Webhook
  let sheetSent = false;
  try {
    const sheetBody = JSON.stringify({
      inquiryId: payload.ticketId,
      timestamp,
      submittedAt: new Date().toISOString(),
      fullName: payload.name,
      name: payload.name,
      email: payload.email,
      phone: payload.phone || 'Not provided',
      company: payload.company || '',
      service: payload.category,
      programType: payload.category,
      program: payload.category,
      budget: payload.budget || '',
      dynamicVal: payload.ticketId,
      message: payload.message,
      sourcePage: payload.source,
      source: payload.source,
      url: typeof window !== 'undefined' ? window.location.href : 'https://monix-softwaresolutions.web.app',
    });

    if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
      const blob = new Blob([sheetBody], { type: 'text/plain' });
      sheetSent = navigator.sendBeacon(DEFAULT_GOOGLE_SHEET_WEBAPP_URL, blob);
    } else {
      await fetch(DEFAULT_GOOGLE_SHEET_WEBAPP_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: sheetBody,
      });
      sheetSent = true;
    }
  } catch (err) {
    console.warn('Google Sheets dispatch failed:', err);
    sheetSent = false;
  }

  // 2. Dispatch to Telegram Bot API (HTML mode — safe against special chars)
  let telegramSent = false;
  let telegramError: string | undefined;

  if (!DEFAULT_TELEGRAM_BOT_TOKEN) {
    telegramError = 'VITE_TELEGRAM_BOT_TOKEN is not configured';
    console.warn('[Telegram] Bot token is missing or needs rotation.');
  } else {
    try {
      const htmlText = [
        `<b>⚡ NEW MONIX INQUIRY</b>`,
        `━━━━━━━━━━━━━━━━━━`,
        `<b>Ticket:</b> <code>${escapeHtml(payload.ticketId)}</code>`,
        `<b>Category:</b> ${escapeHtml(payload.category)}`,
        `<b>Name:</b> ${escapeHtml(payload.name)}`,
        `<b>Email:</b> ${escapeHtml(payload.email)}`,
        payload.phone ? `<b>Phone:</b> ${escapeHtml(payload.phone)}` : '',
        payload.company ? `<b>Company:</b> ${escapeHtml(payload.company)}` : '',
        payload.budget ? `<b>Budget:</b> ${escapeHtml(payload.budget)}` : '',
        `<b>Source:</b> ${escapeHtml(payload.source)}`,
        `<b>Time (IST):</b> ${escapeHtml(timestamp)}`,
        `<b>Message:</b>\n${escapeHtml(payload.message)}`,
        `━━━━━━━━━━━━━━━━━━`,
      ]
        .filter(Boolean)
        .join('\n');

      const tgRes = await fetch(
        `https://api.telegram.org/bot${DEFAULT_TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: 'POST',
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
        telegramSent = true;
      } else {
        telegramError = tgData?.description || `HTTP ${tgRes.status}`;
        console.error('[Telegram] Delivery failed:', telegramError);
      }
    } catch (err: any) {
      telegramError = err?.message || 'Network error';
      console.error('[Telegram] Network failure:', err);
    }
  }

  return { sheetSent, telegramSent, telegramError };
}
