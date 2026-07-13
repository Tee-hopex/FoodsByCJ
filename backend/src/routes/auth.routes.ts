import { Router } from 'express';
import { login, getMe, changePassword } from '../controllers/auth.controller';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post('/login', login);
router.get('/me', requireAuth, getMe);
router.patch('/password', requireAuth, changePassword);

export default router;
