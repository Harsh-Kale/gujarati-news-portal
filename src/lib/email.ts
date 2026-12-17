import 'server-only';
import { siteConfig } from './config';
import { formatDateEn, formatINR } from './utils';

export type EmailStatus = 'sent' | 'sent_by_backend' | 'skipped' | 'failed';

interface ConfirmationEmail {
  to: string;
  name: string;
  reference: string;
  packageName: string;
  priceFrom: number;
  edition: string;
  date: string;
  slotLabel: string;
}

const ENTITIES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ENTITIES[c] ?? c);

export function renderConfirmationEmail(e: ConfirmationEmail) {
  const rows: [string, string][] = [
    ['Reference', e.reference],
    ['Service', e.packageName],
    ['Edition', e.edition],
    ['Date', formatDateEn(e.date)],
    ['Time slot', e.slotLabel],
    ['Starting price', e.priceFrom > 0 ? formatINR(e.priceFrom) : 'Free (subject to approval)'],
  ];
  const subject = `Booking request received — ${e.reference}`;
  const text = [
    `Hello ${e.name},`,
    '',
    `Thank you for your booking request with ${siteConfig.nameEn}. Our team will confirm within one working day.`,
    '',
    ...rows.map(([k, v]) => `${k}: ${v}`),
    '',
    `Questions? Reply to this email or write to ${siteConfig.contactEmail}.`,
  ].join('\n');
  const html = `<!doctype html><html lang="en"><body style="margin:0;background:#f7f4ee;font-family:Arial,sans-serif;color:#1c1917">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border:1px solid #e7e0d4;border-radius:8px">
<tr><td style="padding:20px 24px;border-bottom:3px solid #7a1f1f"><strong style="font-size:20px;color:#7a1f1f">${esc(siteConfig.nameEn)}</strong></td></tr>
<tr><td style="padding:24px">
<p style="margin:0 0 12px">Hello ${esc(e.name)},</p>
<p style="margin:0 0 20px">Thank you for your booking request. Our team will confirm within one working day.</p>
<table role="presentation" width="100%" cellpadding="8" cellspacing="0" style="border-collapse:collapse;font-size:14px">
${rows.map(([k, v]) => `<tr><td style="border-bottom:1px solid #eee;color:#57534e;width:40%">${esc(k)}</td><td style="border-bottom:1px solid #eee"><strong>${esc(v)}</strong></td></tr>`).join('')}
</table>
<p style="margin:20px 0 0;font-size:13px;color:#57534e">Questions? Reply to this email or write to ${esc(siteConfig.contactEmail)}.</p>
</td></tr></table></td></tr></table></body></html>`;
  return { subject, text, html };
}

/** Sends the confirmation through Resend's HTTP API. Never throws. */
export async function sendConfirmationEmail(e: ConfirmationEmail): Promise<EmailStatus> {
  const { subject, text, html } = renderConfirmationEmail(e);
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.info(`[email] RESEND_API_KEY not set — would send "${subject}" to ${e.to}`);
    return 'skipped';
  }
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM ?? 'Bookings <onboarding@resend.dev>',
        to: [e.to],
        reply_to: process.env.EMAIL_REPLY_TO ?? siteConfig.contactEmail,
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error('[email] Resend error', res.status, await res.text().catch(() => ''));
      return 'failed';
    }
    return 'sent';
  } catch (err) {
    console.error('[email] send failed', err);
    return 'failed';
  }
}
