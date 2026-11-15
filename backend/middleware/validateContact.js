const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Removes control characters and angle brackets, collapses odd whitespace.
function clean(value, { multiline = false } = {}) {
  let v = String(value ?? '')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim();
  if (!multiline) v = v.replace(/\s+/g, ' ');
  return v;
}

export function validateContact(req, res, next) {
  const body = req.body || {};
  const name = clean(body.name);
  const email = clean(body.email).toLowerCase();
  const message = clean(body.message, { multiline: true });

  const errors = {};
  if (name.length < 2 || name.length > 80) errors.name = 'Name must be 2-80 characters.';
  if (!EMAIL_RE.test(email) || email.length > 120) errors.email = 'Enter a valid email address.';
  if (message.length < 10 || message.length > 2000) {
    errors.message = 'Message must be 10-2000 characters.';
  }

  if (Object.keys(errors).length) {
    return res.status(400).json({ success: false, message: 'Please check the form fields.', errors });
  }

  req.contact = { name, email, message };
  return next();
}
