import express, { Router } from 'express';
const router: Router = express.Router();
import { DeviceController } from '../controller/device.controller';

const controller = new DeviceController({});

router.post("/pair/generate", controller.generatePairingCode);

export default router;