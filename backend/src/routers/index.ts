import { Router } from 'express';
import StoreRouter from './storeRouter';

const router = Router();
router.use('/api/stores', StoreRouter);

export default router;
