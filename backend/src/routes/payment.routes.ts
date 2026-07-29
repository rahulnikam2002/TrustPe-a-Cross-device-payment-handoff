import { Router } from 'express';
import { paymentController } from '../controllers/payment.controller';
import { asyncHandler } from '../middlewares/errorHandler';

const router = Router();

router.post('/request', asyncHandler(paymentController.createRequest));
router.post('/status', asyncHandler(paymentController.updateStatus));

export default router;
