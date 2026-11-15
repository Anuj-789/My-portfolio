import { config } from '../config/index.js';

/**
 * Sends the portfolio contact notification through the MyMail API.
 * The API key is read from the backend environment only.
 * Body: { to, [toNameField]: toName, data: { name, email, message } }.
 */
export async function sendContactEmail({ name, email, message }) {
  const { apiUrl, apiKey, toEmail, toName, authHeader, authScheme, toNameField } = config.mymail;

  if (!apiUrl || !apiKey || !toEmail) {
    const err = new Error('MyMail is not configured');
    err.code = 'NOT_CONFIGURED';
    throw err;
  }

  const body = {
    to: toEmail,
    data: { name, email, message }, // exactly three template variables
  };
  if (toNameField) body[toNameField] = toName;

  const headers = {
    'Content-Type': 'application/json',
    [authHeader]: authScheme ? `${authScheme} ${apiKey}` : apiKey,
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(apiUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    if (!res.ok) {
      // Log status only. Never log the key or full upstream details to the client.
      const text = await res.text().catch(() => '');
      console.error(`[mymail] HTTP ${res.status}: ${text.slice(0, 300)}`);
      const err = new Error('MyMail request failed');
      err.code = 'UPSTREAM_ERROR';
      err.status = res.status;
      throw err;
    }
    return true;
  } catch (e) {
    if (e.name === 'AbortError') {
      const err = new Error('MyMail timeout');
      err.code = 'UPSTREAM_TIMEOUT';
      throw err;
    }
    throw e;
  } finally {
    clearTimeout(timer);
  }
}
