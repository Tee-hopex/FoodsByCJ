import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { getDashboardStats } from '../controllers/admin.controller';
import { adminGetMenuItems } from '../controllers/menu.controller';

const router = Router();

router.get('/dashboard', requireAuth, getDashboardStats);
router.get('/menu', requireAuth, adminGetMenuItems);

export default router;
