import { Router } from 'express';
import { pairingController } from '../controllers/pairing.controller';
import { asyncHandler } from '../middlewares/errorHandler';

const router = Router();

router.post('/generate', asyncHandler(pairingController.generate));
router.post('/connect', asyncHandler(pairingController.connect));
router.get('/status/:pairingCode', asyncHandler(pairingController.status));

export default router;
