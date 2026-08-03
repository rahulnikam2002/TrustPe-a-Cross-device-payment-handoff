import { Device } from "../models/device.model";
import { DeviceService } from "../services";
import { DeviceRepository } from "../repositories/device.repository";
import { DeviceController } from "../controllers/device.controller";

const deviceRepository = new DeviceRepository(Device);
const deviceService = new DeviceService(deviceRepository);
const deviceController = new DeviceController(deviceService);

export { deviceRepository, deviceService, deviceController };