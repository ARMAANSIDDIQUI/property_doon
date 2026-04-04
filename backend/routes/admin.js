import express from 'express';
import { createProperty, updateProperty, deleteProperty } from '../controllers/admin.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/property', protect, admin, createProperty);
router.put('/property/:id', protect, admin, updateProperty);
router.delete('/property/:id', protect, admin, deleteProperty);

export default router;
