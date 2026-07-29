import { Request, Response } from 'express';
import { deviceService } from '../services/device.service';
import {
    DeviceType,
    RegisterDeviceBody,
    RenameDeviceBody,
    ApiResponse,
} from '../types';

export const deviceController = {
    async register(
        req: Request<object, object, RegisterDeviceBody>,
        res: Response
    ): Promise<void> {
        const { deviceId, deviceType, expoPushToken, deviceName, platform } = req.body;

        if (!deviceId || !deviceType || !expoPushToken) {
            const response: ApiResponse = {
                success: false,
                message: 'deviceId, deviceType and expoPushToken are required',
            };

            res.status(400).json(response);
            return;
        }

        if (!Object.values(DeviceType).includes(deviceType)) {
            const response: ApiResponse = {
                success: false,
                message: 'Invalid deviceType',
            };

            res.status(400).json(response);
            return;
        }

        const device = await deviceService.register({
            deviceId,
            deviceType,
            expoPushToken,
            deviceName,
            platform,
        });

        const response: ApiResponse = {
            success: true,
            data: device,
        };

        res.status(200).json(response);
    },

    async getMine(req: Request, res: Response): Promise<void> {
        const deviceId = req.query.deviceId as string;

        if (!deviceId) {
            const response: ApiResponse = { success: false, message: 'deviceId is required' };
            res.status(400).json(response);
            return;
        }

        const data = await deviceService.getMine(deviceId);
        const response: ApiResponse = { success: true, data };
        res.status(200).json(response);
    },

    async rename(
        req: Request<{ deviceId: string }, object, RenameDeviceBody>,
        res: Response
    ): Promise<void> {
        const { deviceId } = req.params;
        const { name } = req.body;

        if (!name) {
            const response: ApiResponse = { success: false, message: 'name is required' };
            res.status(400).json(response);
            return;
        }

        const device = await deviceService.rename(deviceId, name);
        const response: ApiResponse = { success: true, data: device };
        res.status(200).json(response);
    },

    async disconnect(req: Request<{ deviceId: string }>, res: Response): Promise<void> {
        const { deviceId } = req.params;
        const device = await deviceService.disconnect(deviceId);
        const response: ApiResponse = { success: true, data: device };
        res.status(200).json(response);
    },

    async heartbeat(
        req: Request<object, object, { deviceId: string; batteryLevel?: number }>,
        res: Response
    ): Promise<void> {
        const { deviceId, batteryLevel } = req.body;

        if (!deviceId) {
            const response: ApiResponse = { success: false, message: 'deviceId is required' };
            res.status(400).json(response);
            return;
        }

        await deviceService.heartbeat(deviceId, batteryLevel);
        const response: ApiResponse = { success: true };
        res.status(200).json(response);
    },
};