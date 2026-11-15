import 'dotenv/config';

const required = ['MYMAIL_API_KEY', 'MYMAIL_API_URL', 'MYMAIL_TO_EMAIL'];
const missing = required.filter((k) => !process.env[k]);
if (missing.length) {
  console.warn(`[config] Missing environment variables: ${missing.join(', ')}`);
}

export const config = {
  port: Number(process.env.PORT) || 5000,
  clientOrigins: (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),

  mymail: {
    apiUrl: process.env.MYMAIL_API_URL,
    apiKey: process.env.MYMAIL_API_KEY,
    toEmail: process.env.MYMAIL_TO_EMAIL,
    toName: process.env.MYMAIL_TO_NAME || 'Anuj',

    // ---- TO CONFIRM from your MyMail backend (not guessed) ----
    // 1) How the API key is sent. Example: header "x-api-key" with no scheme,
    //    or header "Authorization" with scheme "Bearer".
    authHeader: process.env.MYMAIL_AUTH_HEADER || 'x-api-key',
    authScheme: process.env.MYMAIL_AUTH_SCHEME || '',
    // 2) Recipient-name field name in the body. Set MYMAIL_TO_NAME_FIELD= (empty) to not send it.
    toNameField: process.env.MYMAIL_TO_NAME_FIELD ?? 'toName',
  },
};
