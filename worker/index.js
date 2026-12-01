const CONTACT_PATH = '/api/contact';
const MAX_BODY_BYTES = 10_000;
const MAX_TURNSTILE_TOKEN_LENGTH = 2_048;
const TURNSTILE_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const CONTACT_TO_EMAIL = 'sahan.dev.tech@gmail.com';
const CONTACT_FROM_EMAIL = 'notifications@sahanpramuditha.com';
const TURNSTILE_TEST_SECRET = '1x0000000000000000000000000000000AA';
const CONTACT_CATEGORIES = new Set([
  'Project inquiry',
  'Research collaboration',
  'Product feedback',
  'General question'
]);

function responseHeaders(origin) {
  const headers = new Headers({
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff'
  });
  if (origin) {
    headers.set('Access-Control-Allow-Origin', origin);
    headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
    headers.set('Access-Control-Allow-Headers', 'Content-Type');
    headers.set('Access-Control-Max-Age', '600');
    headers.set('Vary', 'Origin');
  }
  return headers;
}

function jsonResponse(origin, status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: responseHeaders(origin)
  });
}

function validateSubmission(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return 'invalid_body';
  const { fullName, email, category, message, website, turnstileToken } = body;

  if (typeof website !== 'string' || website.trim()) return 'invalid_submission';
  if (typeof fullName !== 'string' || fullName.trim().length < 2 || fullName.trim().length > 100) {
    return 'invalid_name';
  }
  if (/[\u0000-\u001f\u007f]/.test(fullName)) return 'invalid_name';
  if (
    typeof email !== 'string' ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return 'invalid_email';
  }
  if (typeof category !== 'string' || !CONTACT_CATEGORIES.has(category)) return 'invalid_category';
  if (
    typeof message !== 'string' ||
    message.trim().length < 10 ||
    message.length > 5_000 ||
    /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(message)
  ) {
    return 'invalid_message';
  }
  if (
    typeof turnstileToken !== 'string' ||
    turnstileToken.length === 0 ||
    turnstileToken.length > MAX_TURNSTILE_TOKEN_LENGTH
  ) {
    return 'turnstile_failed';
  }
  return null;
}

function isLocalTurnstileTest(env) {
  const allowedOriginHostname = new URL(env.ALLOWED_ORIGIN).hostname;
  return (
    env.TURNSTILE_TEST_MODE === 'true' &&
    ['localhost', '127.0.0.1', '::1'].includes(allowedOriginHostname) &&
    env.TURNSTILE_SECRET_KEY === TURNSTILE_TEST_SECRET
  );
}

async function readJsonBody(request) {
  const declaredLength = Number(request.headers.get('Content-Length'));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return { error: 'payload_too_large' };
  }
  if (!request.body) return { error: 'invalid_json' };

  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BODY_BYTES) {
      await reader.cancel();
      return { error: 'payload_too_large' };
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return { body: JSON.parse(new TextDecoder().decode(bytes)) };
  } catch {
    return { error: 'invalid_json' };
  }
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function buildEmail(submission) {
  const name = escapeHtml(submission.fullName.trim());
  const email = escapeHtml(submission.email.trim());
  const category = escapeHtml(submission.category);
  const message = escapeHtml(submission.message.trim());
  const text = [
    `Name: ${submission.fullName.trim()}`,
    `Email: ${submission.email.trim()}`,
    `Category: ${submission.category}`,
    '',
    submission.message.trim()
  ].join('\n');

  return {
    subject: `Website contact: ${submission.category}`,
    text,
    html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Category:</strong> ${category}</p><hr><p>${message.replace(/\r?\n/g, '<br>')}</p>`
  };
}

export async function handleContactRequest(request, env, dependencies = {}) {
  const origin = request.headers.get('Origin');
  const allowedOrigin = env.ALLOWED_ORIGIN;
  if (!allowedOrigin || origin !== allowedOrigin) {
    return jsonResponse(null, 403, { accepted: false, error: 'origin_not_allowed' });
  }

  const url = new URL(request.url);
  if (url.pathname !== CONTACT_PATH) {
    return jsonResponse(origin, 404, { accepted: false, error: 'not_found' });
  }
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: responseHeaders(origin) });
  }
  if (request.method !== 'POST') {
    return jsonResponse(origin, 405, { accepted: false, error: 'method_not_allowed' });
  }
  const contentType = request.headers.get('Content-Type')?.split(';', 1)[0].trim().toLowerCase();
  if (contentType !== 'application/json') {
    return jsonResponse(origin, 415, { accepted: false, error: 'unsupported_media_type' });
  }
  if (
    !env.TURNSTILE_SECRET_KEY ||
    !env.TURNSTILE_HOSTNAME ||
    !env.EMAIL ||
    env.CONTACT_TO_EMAIL !== CONTACT_TO_EMAIL ||
    env.CONTACT_FROM_EMAIL !== CONTACT_FROM_EMAIL ||
    !env.CONTACT_RATE_LIMITER
  ) {
    return jsonResponse(origin, 503, { accepted: false, error: 'service_not_configured' });
  }

  const ip = request.headers.get('CF-Connecting-IP');
  if (!ip) return jsonResponse(origin, 400, { accepted: false, error: 'client_ip_unavailable' });

  let rateLimit;
  try {
    rateLimit = await env.CONTACT_RATE_LIMITER.limit({ key: ip });
  } catch (error) {
    console.error(
      'Contact rate limiter failed.',
      error instanceof Error ? error.name : 'UnknownError'
    );
    return jsonResponse(origin, 503, { accepted: false, error: 'service_unavailable' });
  }
  if (!rateLimit.success) {
    return jsonResponse(origin, 429, { accepted: false, error: 'rate_limited' });
  }

  let parsed;
  try {
    parsed = await readJsonBody(request);
  } catch (error) {
    console.error(
      'Contact request body could not be read.',
      error instanceof Error ? error.name : 'UnknownError'
    );
    return jsonResponse(origin, 400, { accepted: false, error: 'invalid_json' });
  }
  if (parsed.error === 'payload_too_large') {
    return jsonResponse(origin, 413, { accepted: false, error: parsed.error });
  }
  if (parsed.error) {
    return jsonResponse(origin, 400, { accepted: false, error: parsed.error });
  }

  const validationError = validateSubmission(parsed.body);
  if (validationError) {
    return jsonResponse(origin, 400, { accepted: false, error: validationError });
  }

  const fetchImpl = dependencies.fetch ?? fetch;
  const submission = parsed.body;
  let verification;
  try {
    const verifyResponse = await fetchImpl(TURNSTILE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        secret: env.TURNSTILE_SECRET_KEY,
        response: submission.turnstileToken,
        remoteip: ip
      }),
      signal: AbortSignal.timeout(8_000)
    });
    if (!verifyResponse.ok) {
      console.error('Turnstile verification returned an unsuccessful HTTP status.', verifyResponse.status);
      return jsonResponse(origin, 502, { accepted: false, error: 'verification_unavailable' });
    }
    verification = await verifyResponse.json();
  } catch (error) {
    console.error(
      'Turnstile verification request failed.',
      error instanceof Error ? error.name : 'UnknownError'
    );
    return jsonResponse(origin, 502, { accepted: false, error: 'verification_unavailable' });
  }

  const localTurnstileTest = isLocalTurnstileTest(env);
  const validTurnstileMetadata = localTurnstileTest
    ? verification?.hostname === 'example.com' && verification?.action === undefined
    : verification?.hostname === env.TURNSTILE_HOSTNAME && verification?.action === 'contact';
  if (verification?.success !== true) {
    const errorCodes = Array.isArray(verification?.['error-codes'])
      ? verification['error-codes']
      : [];
    console.warn('Turnstile rejected contact token.', errorCodes);
    return jsonResponse(origin, 400, { accepted: false, error: 'turnstile_failed' });
  }
  if (!validTurnstileMetadata) {
    console.warn('Turnstile metadata did not match the configured environment.', {
      requestHostname: url.hostname,
      responseHostname: verification.hostname ?? null,
      action: verification.action ?? null,
      localTest: localTurnstileTest
    });
    return jsonResponse(origin, 400, { accepted: false, error: 'turnstile_failed' });
  }

  let deliveryResult;
  try {
    deliveryResult = await env.EMAIL.send({
      to: env.CONTACT_TO_EMAIL,
      from: env.CONTACT_FROM_EMAIL,
      replyTo: submission.email.trim(),
      ...buildEmail(submission)
    });
  } catch (error) {
    console.error(
      'Contact email delivery failed.',
      error instanceof Error ? error.name : 'UnknownError'
    );
    return jsonResponse(origin, 502, { accepted: false, error: 'delivery_unavailable' });
  }

  if (typeof deliveryResult?.messageId !== 'string' || !deliveryResult.messageId) {
    console.error('Contact email binding returned no message ID.');
    return jsonResponse(origin, 502, { accepted: false, error: 'delivery_failed' });
  }

  return jsonResponse(origin, 200, { accepted: true });
}

export default {
  fetch(request, env) {
    return handleContactRequest(request, env);
  }
};
