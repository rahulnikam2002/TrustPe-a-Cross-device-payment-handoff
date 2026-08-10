import express, { Router } from 'express';
const router: Router = express.Router();
import { pairingController } from '../container';
import { authHandler } from '../../../middlewares/authHandler';
import { validate } from '../middlewares';
import { connectWithPrimaryDevice, generatePairinCode } from '@trustpe/schemas';

router.post("/generate/code", authHandler, validate(generatePairinCode), pairingController.generatePairCode.bind(pairingController));
router.post("/connect", authHandler, validate(connectWithPrimaryDevice), pairingController.connectWithPrimatyDevice.bind(pairingController));

export default router;
