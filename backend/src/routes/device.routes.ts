import { Router } from 'express';
import { deviceController } from '../controllers/device.controller';
import { asyncHandler } from '../middlewares/errorHandler';

const router = Router();

router.post('/register', asyncHandler(deviceController.register));
router.post('/heartbeat', asyncHandler(deviceController.heartbeat));
router.get('/mine', asyncHandler(deviceController.getMine));
router.patch('/:deviceId/rename', asyncHandler(deviceController.rename));
router.post('/:deviceId/disconnect', asyncHandler(deviceController.disconnect));

export default router;
