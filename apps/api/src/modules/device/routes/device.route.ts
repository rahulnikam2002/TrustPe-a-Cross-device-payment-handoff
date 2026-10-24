import express, { Router } from 'express';
const router: Router = express.Router();
import { deviceController } from '../container';
import { authHandler } from '../../../middlewares/authHandler';

router.post("/register", authHandler, deviceController.registerDevice.bind(deviceController));
router.get("/paired/devices/:deviceId", authHandler, deviceController.getPairedDevices.bind(deviceController))


export default router;
