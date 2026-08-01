import { Router } from 'express';
import { paymentController } from '../controllers/payment.controller';
import { asyncHandler } from '../middlewares/errorHandler';

const router = Router();

router.get('/history', asyncHandler(paymentController.getHistory));
router.get('/:id', asyncHandler(paymentController.getById));

export default router;
