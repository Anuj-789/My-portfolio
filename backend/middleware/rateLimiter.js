import rateLimit from 'express-rate-limit';

// 5 contact submissions per 15 minutes per IP.
export const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many messages sent. Please try again in a few minutes.',
  },
});
