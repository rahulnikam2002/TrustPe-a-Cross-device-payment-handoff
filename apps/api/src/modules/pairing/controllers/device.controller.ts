import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@trustpe/constants";
import { IPairingDeviceService } from "../services";
import { NextFunction, Request, Response } from "express";
import { ResponseHandler } from "../../../responses/responseHandler";
import { logger } from "../../../config/logger";


export class PairingDeviceController {
    constructor(
        private readonly pairingDeviceService: IPairingDeviceService
    ) { }

    async generatePairCode(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const dto = req.body;
            logger.info(`Received request to pair device with ID ${JSON.stringify(dto)}.`);

            const responseDto = await this.pairingDeviceService.generatePairingCode(dto);

            logger.info(`Pairing code for Device with ID ${dto.deviceId} registered successfully.`);
            ResponseHandler.success(res, 201, responseDto, SUCCESS_MESSAGES.SUCCESS);
        } catch (error) {
            logger.error(`Error registering device: ${error}`);
            next(error);
        }
    }
}