import { Router } from 'express';
import { addComment, getComments } from '../controllers/commentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/:postId', protect, addComment);
router.get('/:postId', getComments);

export default router;