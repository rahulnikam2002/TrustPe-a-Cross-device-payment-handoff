import { Request, Response } from 'express';
import { pairingService } from '../services/pairing.service';
import {
    DeviceType,
    GeneratePairingCodeBody,
    ConnectPairingBody,
    ApiResponse,
} from '../types';

export const pairingController = {
    async generate(
        req: Request<object, object, GeneratePairingCodeBody>,
        res: Response
    ): Promise<void> {
        const { deviceId } = req.body;

        if (!deviceId) {
            const response: ApiResponse = { success: false, message: 'deviceId is required' };
            res.status(400).json(response);
            return;
        }

        const pairing = await pairingService.generate(deviceId);
        const response: ApiResponse = { success: true, data: pairing };
        res.status(201).json(response);
    },

    async connect(
        req: Request<object, object, ConnectPairingBody>,
        res: Response
    ): Promise<void> {
        const { pairingCode, deviceId, deviceType, expoPushToken, deviceName, platform } = req.body;

        if (!pairingCode || !deviceId || !deviceType || !expoPushToken) {
            const response: ApiResponse = {
                success: false,
                message: 'pairingCode, deviceId, deviceType and expoPushToken are required',
            };
            res.status(400).json(response);
            return;
        }

        if (!Object.values(DeviceType).includes(deviceType)) {
            const response: ApiResponse = { success: false, message: 'Invalid deviceType' };
            res.status(400).json(response);
            return;
        }

        const pairing = await pairingService.connect({
            pairingCode,
            deviceId,
            deviceType,
            expoPushToken,
            deviceName,
            platform,
        });

        const response: ApiResponse = { success: true, data: pairing };
        res.status(200).json(response);
    },

    async status(req: Request<{ pairingCode: string }>, res: Response): Promise<void> {
        const { pairingCode } = req.params;
        const pairing = await pairingService.getStatus(pairingCode);
        const response: ApiResponse = { success: true, data: pairing };
        res.status(200).json(response);
    },
};
