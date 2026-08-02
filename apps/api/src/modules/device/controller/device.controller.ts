import { Request, Response } from "express";


export class DeviceController {
    deviceService: any;
    constructor(DeviceService: any) {
        this.deviceService = DeviceService;
    }

    async generatePairingCode(req: Request, res: Response): Promise<any> {
        const { deviceId } = req.body;
        if (!deviceId) {
            return res.status(400).json({ message: "deviceId is required" });
        }

        const pairingCode = await this.deviceService.generatePairingCode(deviceId);
        return res.status(200).json({ pairingCode })
    }
}