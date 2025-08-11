import { Router } from 'express';
import { getProfile, updateProfile, followUser, unfollowUser } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';
import multer from 'multer';

const upload = multer({ dest: 'uploads/' });

const router = Router();

router.get('/:id', getProfile);
router.put('/profile', protect, upload.single('profilePic'), updateProfile);
router.post('/follow/:id', protect, followUser);
router.post('/unfollow/:id', protect, unfollowUser);

export default router;