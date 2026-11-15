import { Router } from 'express';
import { handleContact } from '../controllers/contactController.js';
import { validateContact } from '../middleware/validateContact.js';
import { contactLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.post('/contact', contactLimiter, validateContact, handleContact);

export default router;
