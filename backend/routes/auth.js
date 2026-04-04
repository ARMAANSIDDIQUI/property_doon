import express from 'express';
import { registerStudent, googleAuth, logout } from '../controllers/auth.js';

const router = express.Router();

router.post('/register', registerStudent);
router.post('/google', googleAuth);
router.post('/logout', logout);

export default router;
