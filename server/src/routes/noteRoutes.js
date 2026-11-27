import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { uploadNote, getNotes, deleteNote, searchNotesRAG } from '../controllers/noteController.js';
import { protect } from '../middleware/authMiddleware.js';

const uploadDir = path.resolve('uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, `${uniqueSuffix}-${file.originalname}`);
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = ['.pdf', '.docx', '.doc', '.pptx', '.ppt', '.txt'];
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowed.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error(`Unsupported file type: ${ext}. Please upload PDF, DOCX, PPTX, or TXT.`));
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 }, // 25 MB limit
  fileFilter,
});

const router = express.Router();

router.use(protect);

router.route('/').get(getNotes);
router.post('/upload', upload.single('file'), uploadNote);
router.delete('/:id', deleteNote);
router.post('/search', searchNotesRAG);

export default router;
