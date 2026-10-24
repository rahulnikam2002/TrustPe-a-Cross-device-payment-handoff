import express, { Router } from 'express';
const router: Router = express.Router();
import { authHandler } from '../../../middlewares/authHandler';
import { paymentRequestController } from '../container/paymentRequest.container';
import { validate } from '../middleware/validate.middleware';
import { sendPaymentRequestValidationSchema } from '@trustpe/schemas';


router.post("/send/request", authHandler, validate(sendPaymentRequestValidationSchema), paymentRequestController.sendPaymentRequest.bind(paymentRequestController))

export default router