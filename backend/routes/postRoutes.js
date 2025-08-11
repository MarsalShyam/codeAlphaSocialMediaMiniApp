import { Router } from 'express';
import { createPost, getPosts, likePost } from '../controllers/postController.js';
import { protect } from '../middleware/authMiddleware.js';
import multer from 'multer';

const upload = multer({ dest: 'uploads/' });

const router = Router();

router.post('/', protect, upload.single('image'), createPost);
router.get('/', getPosts);
router.post('/:id/like', protect, likePost);

export default router;