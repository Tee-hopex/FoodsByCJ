import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { getDashboardStats, getSettings, updateSettings } from '../controllers/admin.controller';
import { adminGetMenuItems } from '../controllers/menu.controller';
import { uploadImage, removeImage } from '../controllers/upload.controller';
import { uploadMiddleware } from '../middleware/upload';

const router = Router();

router.use(requireAuth);

router.get('/dashboard', getDashboardStats);
router.get('/menu', adminGetMenuItems);

router.get('/settings', getSettings);
router.put('/settings', updateSettings);
router.patch('/settings', updateSettings);

router.post('/upload', uploadMiddleware.single('file'), uploadImage);
router.delete('/upload', removeImage);

export default router;
