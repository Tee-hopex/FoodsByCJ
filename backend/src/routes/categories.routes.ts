import { Router } from 'express';
import { getCategories } from '../controllers/menu.controller';

const router = Router();

router.get('/', getCategories);

export default router;
