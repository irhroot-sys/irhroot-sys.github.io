import { clearStaleMarketCache, getMarketSnapshot } from './market';
import type { Env, QuoteInput, QuoteNotification } from './types';
import { parseQuoteInput, ValidationError } from './validation';

const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const MAX_BODY_BYTES = 16_384;
const QUOTE_RETENTION_DAYS = 90;
const MAX_NOTIFICATION_RETRIES = 5;

function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: JSON_HEADERS });
}

function allowedOrigin(request: Request, env: Env) {
  const origin = request.headers.get('origin');
  if (env.ENVIRONMENT !== 'production') return !origin || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  return origin === 'https://aalkc.com' || origin === 'https://www.aalkc.com';
}

export async function verifyTurnstile(token: string, secret: string, remoteip?: string) {
  const body = new FormData();
  body.set('secret', secret);
  body.set('response', token);
  if (remoteip) body.set('remoteip', remoteip);
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  if (!response.ok) return false;
  const result = await response.json() as { success?: boolean; hostname?: string; action?: string };
  return result.success === true &&
    (result.hostname === 'aalkc.com' || result.hostname === 'www.aalkc.com') &&
    result.action === 'quote_request';
}

async function createQuote(request: Request, env: Env) {
  if (!allowedOrigin(request, env)) return json({ error: 'origin_not_allowed' }, 403);
  if (!env.TURNSTILE_SECRET) return json({ error: 'service_not_configured' }, 503);

  const contentLength = Number(request.headers.get('content-length') || '0');
  if (contentLength > MAX_BODY_BYTES) return json({ error: 'payload_too_large' }, 413);

  let input: QuoteInput;
  try {
    input = parseQuoteInput(await request.json());
  } catch (error) {
    if (error instanceof ValidationError) return json({ error: 'validation_failed', fields: error.fields }, 400);
    return json({ error: 'invalid_json' }, 400);
  }

  const clientIp = request.headers.get('CF-Connecting-IP') || undefined;
  if (env.QUOTE_RATE_LIMITER && clientIp) {
    const rate = await env.QUOTE_RATE_LIMITER.limit({ key: clientIp });
    if (!rate.success) return json({ error: 'rate_limited' }, 429);
  }
  if (!await verifyTurnstile(input.turnstileToken, env.TURNSTILE_SECRET, clientIp)) {
    return json({ error: 'turnstile_failed' }, 403);
  }

  const id = crypto.randomUUID();
  const createdAt = new Date();
  const expiresAt = quoteExpiry(createdAt);
  await env.DB.prepare(`INSERT INTO quote_requests
    (id, name, company, email, phone, message, material, weight_tons, currency, market_snapshot_id, consent_at, created_at, expires_at, notification_status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'queued')`)
    // The email column is NOT NULL, so a request without one stores ''.
    .bind(id, input.name, input.company ?? null, input.email ?? '', input.phone, input.message,
      input.material ?? null, input.weightTons ?? null, input.currency ?? null,
      input.marketSnapshotId ?? null, createdAt.toISOString(), createdAt.toISOString(), expiresAt.toISOString())
    .run();

  const { turnstileToken: _discarded, ...safeQuote } = input;
  try {
    await env.QUOTE_QUEUE.send({ id, quote: safeQuote, createdAt: createdAt.toISOString() });
  } catch {
    await env.DB.prepare("UPDATE quote_requests SET notification_status = 'failed' WHERE id = ?").bind(id).run();
  }
  return json({ id, status: 'received' }, 202);
}

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]!);
}

export function quoteExpiry(createdAt: Date) {
  return new Date(createdAt.getTime() + QUOTE_RETENTION_DAYS * 24 * 60 * 60 * 1000);
}

export function buildQuoteEmail(message: QuoteNotification, to = 'contact@aalkc.com', from = 'quotes@aalkc.com') {
  const quote = message.quote;
  const text = [
    `Quote reference: ${message.id}`, `Name: ${quote.name}`, `Company: ${quote.company || '-'}`,
    `Email: ${quote.email || '-'}`, `Phone: ${quote.phone}`, `Material: ${quote.material || '-'}`,
    `Weight: ${quote.weightTons ? `${quote.weightTons} tons` : '-'}`, `Currency: ${quote.currency || '-'}`,
    '', quote.message,
  ].join('\n');
  return {
    to, from, replyTo: quote.email,
    subject: `AALKC quote request ${message.id}`, text,
    html: `<h1>New AALKC quote request</h1><pre>${escapeHtml(text)}</pre>`,
  };
}

class EmailSendError extends Error {
  constructor(readonly code: string) { super(code); }
}

// Resend's error body names the failure (e.g. validation_error); keep only
// that bounded name, never the provider's free-text message.
export async function sendViaResend(email: ReturnType<typeof buildQuoteEmail>, apiKey: string) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: `AALKC Website <${email.from}>`, to: [email.to], reply_to: email.replyTo,
      subject: email.subject, text: email.text, html: email.html,
    }),
  });
  if (response.ok) return;
  let name = '';
  try { name = String(((await response.json()) as { name?: unknown }).name ?? ''); } catch { /* non-JSON error body */ }
  throw new EmailSendError(`RESEND_${response.status}${name ? `_${name}` : ''}`);
}

async function sendQuoteNotification(message: QuoteNotification, env: Env) {
  const to = env.QUOTE_TO_EMAIL || 'contact@aalkc.com';
  const from = env.QUOTE_FROM_EMAIL || 'quotes@aalkc.com';
  const email = buildQuoteEmail(message, to, from);
  if (env.RESEND_API_KEY) await sendViaResend(email, env.RESEND_API_KEY);
  else await env.EMAIL.send({ to: email.to, from: email.from, subject: email.subject, text: email.text, html: email.html });
  await env.DB.batch([
    env.DB.prepare("UPDATE quote_requests SET notification_status = 'sent' WHERE id = ?").bind(message.id),
    env.DB.prepare('DELETE FROM quote_notification_failures WHERE quote_id = ?').bind(message.id),
  ]);
}

export function safeEmailErrorCode(error: unknown) {
  const candidate = error && typeof error === 'object' && 'code' in error && typeof error.code === 'string'
    ? error.code
    : 'EMAIL_SEND_FAILED';
  return candidate.toUpperCase().replace(/[^A-Z0-9_.-]/g, '_').slice(0, 64) || 'EMAIL_SEND_FAILED';
}

export function isFinalQueueAttempt(attempts: number, maxRetries = MAX_NOTIFICATION_RETRIES) {
  return attempts > maxRetries;
}

async function recordFinalNotificationFailure(message: QuoteNotification, attempts: number, errorCode: string, env: Env) {
  const failedAt = new Date().toISOString();
  await env.DB.batch([
    env.DB.prepare("UPDATE quote_requests SET notification_status = 'failed' WHERE id = ?").bind(message.id),
    env.DB.prepare(`INSERT INTO quote_notification_failures (quote_id, error_code, attempts, failed_at)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(quote_id) DO UPDATE SET error_code = excluded.error_code, attempts = excluded.attempts, failed_at = excluded.failed_at`)
      .bind(message.id, errorCode, attempts, failedAt),
  ]);
}

interface StoredQuoteRow {
  id: string; name: string; company: string | null; email: string; phone: string; message: string;
  material: string | null; weight_tons: number | null; currency: 'SAR' | 'USD' | null;
  market_snapshot_id: string | null; created_at: string;
}

export function notificationFromRow(row: StoredQuoteRow): QuoteNotification {
  return {
    id: row.id, createdAt: row.created_at,
    quote: {
      name: row.name, phone: row.phone, message: row.message, consent: true,
      ...(row.email ? { email: row.email } : {}),
      ...(row.company ? { company: row.company } : {}),
      ...(row.material ? { material: row.material } : {}),
      ...(row.weight_tons != null ? { weightTons: row.weight_tons } : {}),
      ...(row.currency ? { currency: row.currency } : {}),
      ...(row.market_snapshot_id ? { marketSnapshotId: row.market_snapshot_id } : {}),
    },
  };
}

// A notification that exhausted its queue retries is otherwise never sent.
// Once a working sender is configured, the daily job queues every unexpired
// failed request again, so a mail outage delays leads instead of losing them.
export async function requeueFailedNotifications(env: Env) {
  if (!env.RESEND_API_KEY) return 0;
  const { results } = await env.DB.prepare(`SELECT id, name, company, email, phone, message, material, weight_tons, currency,
      market_snapshot_id, created_at FROM quote_requests WHERE notification_status = 'failed' AND expires_at >= ? LIMIT 50`)
    .bind(new Date().toISOString()).all<StoredQuoteRow>();
  let queued = 0;
  for (const row of results) {
    await env.DB.prepare("UPDATE quote_requests SET notification_status = 'queued' WHERE id = ?").bind(row.id).run();
    try {
      await env.QUOTE_QUEUE.send(notificationFromRow(row));
      queued += 1;
    } catch {
      // Leave it failed, so the next run picks it up again.
      await env.DB.prepare("UPDATE quote_requests SET notification_status = 'failed' WHERE id = ?").bind(row.id).run();
    }
  }
  return queued;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (request.method === 'GET' && url.pathname === '/api/health') return json({ status: 'ok' });
    if (request.method === 'GET' && url.pathname === '/api/market') {
      try {
        const snapshot = await getMarketSnapshot(env);
        return snapshot ? json(snapshot) : json({ status: 'unavailable', reason: 'provider_not_configured' }, 503);
      } catch {
        return json({ status: 'unavailable', reason: 'provider_error' }, 503);
      }
    }
    if (request.method === 'POST' && url.pathname === '/api/quotes') return createQuote(request, env);
    return json({ error: 'not_found' }, 404);
  },
  async queue(batch: MessageBatch<QuoteNotification>, env: Env) {
    for (const message of batch.messages) {
      try {
        await sendQuoteNotification(message.body, env);
        message.ack();
      } catch (error) {
        const errorCode = safeEmailErrorCode(error);
        const finalAttempt = isFinalQueueAttempt(message.attempts);
        console.error('Quote email notification failed', {
          quoteId: message.body.id,
          attempts: message.attempts,
          finalAttempt,
          errorCode,
        });
        if (finalAttempt) {
          await recordFinalNotificationFailure(message.body, message.attempts, errorCode, env);
        }
        message.retry();
      }
    }
  },
  async scheduled(_controller: ScheduledController, env: Env) {
    await env.DB.prepare('DELETE FROM quote_requests WHERE expires_at < ?').bind(new Date().toISOString()).run();
    await requeueFailedNotifications(env);
    await clearStaleMarketCache(env);
  },
} satisfies ExportedHandler<Env, QuoteNotification>;
