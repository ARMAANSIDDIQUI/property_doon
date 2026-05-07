import express from 'express';
import { getProperties, getPropertyById, createPropertyPublic } from '../controllers/property.js';
const router = express.Router();

router.get('/', getProperties);
router.get('/:id', getPropertyById);
router.post('/submit', createPropertyPublic);

export default router;
