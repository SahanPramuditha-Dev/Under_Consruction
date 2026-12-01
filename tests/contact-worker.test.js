import test from 'node:test';
import assert from 'node:assert/strict';
import { handleContactRequest } from '../worker/index.js';

const CONTACT_ORIGIN = 'https://sahanpramuditha.com';
const LOCAL_ORIGIN = 'http://localhost:8000';
const LOCAL_WORKER_URL = 'http://localhost:8787';
const TEST_SECRET = '1x0000000000000000000000000000000AA';
const validSubmission = {
  fullName: 'Ada Lovelace',
  email: 'ada@example.com',
  category: 'Project inquiry',
  message: 'I would like to discuss a project with you.',
  website: '',
  turnstileToken: 'valid-turnstile-token'
};

function createEmailBinding({ result = { messageId: 'email_123' }, error } = {}) {
  const messages = [];
  return {
    messages,
    binding: {
      async send(message) {
        messages.push(message);
        if (error) throw error;
        return result;
      }
    }
  };
}

function createEnv(overrides = {}) {
  const email = createEmailBinding();
  return {
    ALLOWED_ORIGIN: CONTACT_ORIGIN,
    TURNSTILE_HOSTNAME: 'sahanpramuditha.com',
    TURNSTILE_SECRET_KEY: 'production-test-secret',
    CONTACT_TO_EMAIL: 'sahan.dev.tech@gmail.com',
    CONTACT_FROM_EMAIL: 'notifications@sahanpramuditha.com',
    CONTACT_RATE_LIMITER: { limit: async () => ({ success: true }) },
    EMAIL: email.binding,
    ...overrides,
    __emailMessages: email.messages
  };
}

function createRequest(body = validSubmission, options = {}) {
  const local = options.local === true;
  const origin = options.origin ?? (local ? LOCAL_ORIGIN : CONTACT_ORIGIN);
  const url = options.url ?? (local ? LOCAL_WORKER_URL : CONTACT_ORIGIN);
  const method = options.method ?? 'POST';
  const headers = new Headers({
    Origin: origin,
    'Content-Type': 'application/json',
    'CF-Connecting-IP': '192.0.2.10',
    ...options.headers
  });
  const requestBody = method === 'GET' || method === 'HEAD'
    ? undefined
    : options.rawBody ?? JSON.stringify(body);

  return new Request(`${url}${options.path ?? '/api/contact'}`, {
    method,
    headers,
    body: requestBody
  });
}

function siteverifyFetch({
  verification = { success: true, hostname: 'sahanpramuditha.com', action: 'contact' },
  status = 200,
  error,
  calls = []
} = {}) {
  const fetch = async (url, init) => {
    calls.push({ url, init });
    if (error) throw error;
    return Response.json(verification, { status });
  };
  return { fetch, calls };
}

test('rejects disallowed origins and unsupported content types', async () => {
  const crossOriginRequest = createRequest(validSubmission, {
    headers: { Origin: 'https://attacker.example' }
  });
  const crossOrigin = await handleContactRequest(crossOriginRequest, createEnv());
  assert.equal(crossOrigin.status, 403);
  assert.equal(crossOrigin.headers.get('Access-Control-Allow-Origin'), null);

  const wrongContentType = createRequest(validSubmission, {
    headers: { 'Content-Type': 'application/jsonp' }
  });
  const unsupported = await handleContactRequest(wrongContentType, createEnv());
  assert.equal(unsupported.status, 415);
});

test('accepts preflight only for the configured origin and rejects other methods', async () => {
  const preflight = await handleContactRequest(
    createRequest(null, { method: 'OPTIONS' }),
    createEnv()
  );
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get('Access-Control-Allow-Origin'), CONTACT_ORIGIN);

  const get = await handleContactRequest(
    createRequest(null, { method: 'GET' }),
    createEnv()
  );
  assert.equal(get.status, 405);
});

test('validates required fields, email headers, and the honeypot', async () => {
  for (const [body, expectedError] of [
    [{ ...validSubmission, email: 'not-an-email' }, 'invalid_email'],
    [{ ...validSubmission, email: 'ada@example.com\r\nBcc:spam@example.com' }, 'invalid_email'],
    [{ ...validSubmission, category: 'Other' }, 'invalid_category'],
    [{ ...validSubmission, message: 'short' }, 'invalid_message'],
    [{ ...validSubmission, website: 'filled by bot' }, 'invalid_submission']
  ]) {
    const response = await handleContactRequest(createRequest(body), createEnv());
    assert.equal(response.status, 400);
    assert.equal((await response.json()).error, expectedError);
  }
});

test('rejects requests over the body size limit', async () => {
  const response = await handleContactRequest(
    createRequest(validSubmission, { headers: { 'Content-Length': '10001' } }),
    createEnv()
  );
  assert.equal(response.status, 413);
});

test('stops rate-limited requests before Turnstile or email delivery', async () => {
  const { fetch, calls } = siteverifyFetch();
  const env = createEnv({
    CONTACT_RATE_LIMITER: { limit: async () => ({ success: false }) }
  });
  const response = await handleContactRequest(createRequest(), env, { fetch });
  assert.equal(response.status, 429);
  assert.equal(calls.length, 0);
  assert.equal(env.__emailMessages.length, 0);
});

test('fails closed when any required binding or fixed address is misconfigured', async () => {
  const { fetch, calls } = siteverifyFetch();
  for (const overrides of [
    { TURNSTILE_SECRET_KEY: undefined },
    { TURNSTILE_HOSTNAME: undefined },
    { CONTACT_RATE_LIMITER: undefined },
    { EMAIL: undefined },
    { CONTACT_TO_EMAIL: 'visitor-controlled@example.com' },
    { CONTACT_FROM_EMAIL: 'other@sahanpramuditha.com' }
  ]) {
    const response = await handleContactRequest(
      createRequest(),
      createEnv(overrides),
      { fetch }
    );
    assert.equal(response.status, 503);
    assert.equal((await response.json()).error, 'service_not_configured');
  }
  assert.equal(calls.length, 0);
});

test('rejects missing and malformed Turnstile tokens before verification', async () => {
  const { fetch, calls } = siteverifyFetch();
  for (const token of ['', undefined, 'x'.repeat(2049)]) {
    const body = { ...validSubmission, turnstileToken: token };
    const response = await handleContactRequest(createRequest(body), createEnv(), { fetch });
    assert.equal(response.status, 400);
    assert.equal((await response.json()).error, 'turnstile_failed');
  }
  assert.equal(calls.length, 0);
});

test('rejects expired, invalid, and duplicate Turnstile tokens', async () => {
  for (const verification of [
    { success: false, 'error-codes': ['timeout-or-duplicate'] },
    { success: false, 'error-codes': ['invalid-input-response'] },
    { success: false, 'error-codes': ['timeout-or-duplicate'] }
  ]) {
    const { fetch, calls } = siteverifyFetch({ verification });
    const env = createEnv();
    const response = await handleContactRequest(createRequest(), env, { fetch });
    assert.equal(response.status, 400);
    assert.equal((await response.json()).accepted, false);
    assert.equal(calls.length, 1);
    assert.equal(env.__emailMessages.length, 0);
  }
});

test('uses official Turnstile test keys only for localhost', async () => {
  const { fetch } = siteverifyFetch({
    verification: { success: true, hostname: 'example.com' }
  });
  const email = createEmailBinding();
  const env = createEnv({
    ALLOWED_ORIGIN: LOCAL_ORIGIN,
    TURNSTILE_HOSTNAME: 'localhost',
    TURNSTILE_SECRET_KEY: TEST_SECRET,
    TURNSTILE_TEST_MODE: 'true',
    EMAIL: email.binding
  });
  const localResponse = await handleContactRequest(
    createRequest(validSubmission, { local: true, url: CONTACT_ORIGIN }),
    env,
    { fetch }
  );
  assert.equal(localResponse.status, 200);
  assert.equal(email.messages.length, 1);

  const productionEnv = createEnv({
    TURNSTILE_SECRET_KEY: TEST_SECRET,
    TURNSTILE_TEST_MODE: 'true'
  });
  const productionResponse = await handleContactRequest(
    createRequest(validSubmission, { origin: CONTACT_ORIGIN, url: CONTACT_ORIGIN }),
    productionEnv,
    { fetch }
  );
  assert.equal(productionResponse.status, 400);
  assert.equal(productionEnv.__emailMessages.length, 0);
});

test('requires the configured hostname and contact action outside local test mode', async () => {
  for (const verification of [
    { success: true, hostname: 'attacker.example', action: 'contact' },
    { success: true, hostname: 'sahanpramuditha.com', action: 'signup' },
    { success: true, hostname: 'example.com' }
  ]) {
    const { fetch, calls } = siteverifyFetch({ verification });
    const env = createEnv();
    const response = await handleContactRequest(createRequest(), env, { fetch });
    assert.equal(response.status, 400);
    assert.equal((await response.json()).accepted, false);
    assert.equal(calls.length, 1);
    assert.equal(env.__emailMessages.length, 0);
  }
});

test('reports Siteverify transport and HTTP failures without delivering email', async () => {
  const cases = [
    siteverifyFetch({ error: new Error('test network error') }),
    siteverifyFetch({ status: 503 })
  ];
  for (const { fetch } of cases) {
    const env = createEnv();
    const response = await handleContactRequest(createRequest(), env, { fetch });
    assert.equal(response.status, 502);
    assert.equal((await response.json()).accepted, false);
    assert.equal(env.__emailMessages.length, 0);
  }
});

test('rejects a repeated single-use token without sending a second message', async () => {
  let verifyCount = 0;
  const fetch = async () => {
    verifyCount += 1;
    return Response.json(
      verifyCount === 1
        ? { success: true, hostname: 'sahanpramuditha.com', action: 'contact' }
        : { success: false, 'error-codes': ['timeout-or-duplicate'] }
    );
  };
  const env = createEnv();

  const first = await handleContactRequest(createRequest(), env, { fetch });
  const second = await handleContactRequest(createRequest(), env, { fetch });

  assert.equal(first.status, 200);
  assert.equal(second.status, 400);
  assert.equal(verifyCount, 2);
  assert.equal(env.__emailMessages.length, 1);
});

test('reports native Email Sending failures without returning acceptance', async () => {
  const env = createEnv({
    EMAIL: createEmailBinding({ error: new Error('mock delivery failure') }).binding
  });
  const { fetch } = siteverifyFetch();
  const response = await handleContactRequest(createRequest(), env, { fetch });
  assert.equal(response.status, 502);
  assert.equal((await response.json()).accepted, false);
});

test('requires the Email Sending binding to return a message ID', async () => {
  const env = createEnv({
    EMAIL: createEmailBinding({ result: {} }).binding
  });
  const { fetch } = siteverifyFetch();
  const response = await handleContactRequest(createRequest(), env, { fetch });
  assert.equal(response.status, 502);
  assert.equal((await response.json()).error, 'delivery_failed');
});

test('sends a fixed recipient and sender, validated reply-to, and escaped content', async () => {
  const email = createEmailBinding();
  const env = createEnv({ EMAIL: email.binding });
  const { fetch } = siteverifyFetch();
  const response = await handleContactRequest(
    createRequest({
      ...validSubmission,
      fullName: '<img src=x onerror=alert(1)>',
      message: '<script>alert("x")</script>\nDetails follow.'
    }),
    env,
    { fetch }
  );

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { accepted: true });
  assert.equal(email.messages.length, 1);
  assert.deepEqual(email.messages[0], {
    to: 'sahan.dev.tech@gmail.com',
    from: 'notifications@sahanpramuditha.com',
    replyTo: validSubmission.email,
    subject: 'Website contact: Project inquiry',
    text: 'Name: <img src=x onerror=alert(1)>\nEmail: ada@example.com\nCategory: Project inquiry\n\n<script>alert("x")</script>\nDetails follow.',
    html: '<p><strong>Name:</strong> &lt;img src=x onerror=alert(1)&gt;</p><p><strong>Email:</strong> ada@example.com</p><p><strong>Category:</strong> Project inquiry</p><hr><p>&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;<br>Details follow.</p>'
  });
});
