import express from 'express';
import { createLead, getMyLeads } from '../controllers/lead.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, createLead);
router.get('/my-leads', protect, getMyLeads);

export default router;
