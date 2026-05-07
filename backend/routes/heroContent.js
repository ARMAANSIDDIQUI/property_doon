import express from 'express';
import { getHeroContent, updateHeroContent } from '../controllers/heroContent.js';

const router = express.Router();

router.get('/', getHeroContent);
router.put('/', updateHeroContent);

export default router;
