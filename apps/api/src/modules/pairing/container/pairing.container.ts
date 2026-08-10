import { PairingSession } from "../models/pairingSession.model";
import { DevicePairModel } from "../models/devicePair.model";
import { PairingDeviceService } from "../services";
import { PairingRepository } from "../repositories";
import { PairingDeviceController } from "../controllers/device.controller";
import { deviceService } from "../../device/container";


const pairingDeviceRepository = new PairingRepository(PairingSession, DevicePairModel);
const pairingService = new PairingDeviceService(pairingDeviceRepository, deviceService);
const pairingController = new PairingDeviceController(pairingService);

export { pairingService, pairingController, pairingDeviceRepository };