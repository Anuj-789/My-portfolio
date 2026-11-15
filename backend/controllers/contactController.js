import { sendContactEmail } from '../services/mymailService.js';

export async function handleContact(req, res) {
  // Honeypot: real users never fill this hidden field (optional anti-spam).
  if (req.body?.website) {
    return res.status(200).json({ success: true, message: 'Thank you! Your message has been sent.' });
  }

  try {
    await sendContactEmail(req.contact);
    return res.status(200).json({
      success: true,
      message: 'Thank you! Your message has been sent. I will get back to you soon.',
    });
  } catch (err) {
    console.error(`[contact] failed: ${err.code || err.message}`);
    const status = err.code === 'NOT_CONFIGURED' ? 500 : 502;
    return res.status(status).json({
      success: false,
      message: 'Sorry, your message could not be sent right now. Please try again later.',
    });
  }
}
