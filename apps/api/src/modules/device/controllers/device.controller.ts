import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@trustpe/constants";
import { IDeviceService } from "../services";
import { NextFunction, Request, Response } from "express";
import { ResponseHandler } from "../../../responses/responseHandler";
import { logger } from "../../../config/logger";
import { sign, SignOptions } from "jsonwebtoken";
import { NotFoundError } from "../../../errors";

export class DeviceController {
    constructor(
        private readonly deviceService: IDeviceService
    ) { }

    async registerDevice(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const dto = { ...req.body, userId: req.user?._id }
            logger.info(`Received request to register device with ID ${JSON.stringify(dto)}.`);

            const responseDto = await this.deviceService.registerDevice(dto);

            logger.info(`Device with ID ${dto.deviceId} registered successfully.`);
            ResponseHandler.success(res, 201, responseDto, SUCCESS_MESSAGES.DEVICE_REGISTERED);
        } catch (error) {
            logger.error(`Error registering device: ${error}`);
            next(error);
        }
    }

    async getPairedDevices(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const deviceId = req.params.deviceId;
            if (!deviceId) {
                throw new NotFoundError("DeviceId not found")
            }

            const responseDto = await this.deviceService.getPairedDevices(deviceId as any);

            ResponseHandler.success(res, 201, responseDto, SUCCESS_MESSAGES.DEVICE_REGISTERED);
        } catch (error) {
            logger.error(`Error registering device: ${error}`);
            next(error);
        }
    }
}