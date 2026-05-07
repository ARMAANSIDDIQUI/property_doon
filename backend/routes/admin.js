import express from 'express';
import { 
  createProperty, 
  updateProperty, 
  deleteProperty, 
  getPendingProperties, 
  getLeads, 
  updateLeadStatus, 
  updatePropertyStatus 
} from '../controllers/admin.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Property management
router.post('/property', protect, admin, createProperty);
router.put('/property/:id', protect, admin, updateProperty);
router.delete('/property/:id', protect, admin, deleteProperty);
router.get('/properties/pending', protect, admin, getPendingProperties);
router.patch('/property/:id/status', protect, admin, updatePropertyStatus);

// Lead management
router.get('/leads', protect, admin, getLeads);
router.patch('/lead/:id/status', protect, admin, updateLeadStatus);

export default router;
