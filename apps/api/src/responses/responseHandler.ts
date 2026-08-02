import { SUCCESS_MESSAGES } from "@trustpe/constants";
import { Response } from "express"

export class ResponseHandler {
    static success<T>(res: Response, statusCode: number, data: T, message: string) {
        res.status(statusCode).json({
            success: true,
            message: message || SUCCESS_MESSAGES.SUCCESS,
            data
        })
    }

    static error(res: Response, statusCode: number, message: string, error?: unknown) {
        res.status(statusCode).json({
            success: false,
            message,
            error
        })
    }
}