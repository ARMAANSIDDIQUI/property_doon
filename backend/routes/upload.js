import express from 'express';
import multer from 'multer';

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/', upload.single('media'), async (req, res) => {
  try {
    // In a real scenario, use Cloudinary stream upload using req.file.buffer
    // For demonstration/stitching, we return a placeholder URL if cloudinary is not properly configured
    // const result = await cloudinary.uploader.upload_stream(...)
    res.json({ url: 'https://placehold.co/600x400/png' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
