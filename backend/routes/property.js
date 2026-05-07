import express from 'express';
import { getProperties, getPropertyById, getPropertyBySlug, createPropertyPublic, toggleShortlist, getFilterData } from '../controllers/property.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getProperties);
router.get('/filter-data', getFilterData);
router.post('/submit', createPropertyPublic);
router.post('/shortlist', protect, toggleShortlist);
router.get('/:id', getPropertyById);
router.get('/slug/:slug', getPropertyBySlug);

export default router;
