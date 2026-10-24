import { NextFunction, Request, Response } from "express";
import { IPaymentRequestService } from "../services/paymentRequest.service.interface";
import { logger } from "../../../config/logger";
import { ResponseHandler } from "../../../responses/responseHandler";
import { ERROR_MESSAGES, HTTP_STATUS, SUCCESS_MESSAGES } from "@trustpe/constants";

export class PaymentRequestController {
    constructor(
        private readonly paymentRequestService: IPaymentRequestService
    ) { }

    async sendPaymentRequest(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            if (!req.user) {
                ResponseHandler.error(res, HTTP_STATUS.UNAUTHORIZED, ERROR_MESSAGES.UNAUTHORIZED)
                return;
            }

            const dto = req.body;
            logger.info(`Received request to initiate Payment Request ${JSON.stringify(dto)}.`);
            const response = await this.paymentRequestService.sendPaymentRequest({
                ...dto,
                userId: req.user._id,
            });
            ResponseHandler.success(res, 201, response, SUCCESS_MESSAGES.SUCCESS)
        } catch (error) {
            logger.error(`Error registering device: ${error}`);

            next(error);
        }
    }
}