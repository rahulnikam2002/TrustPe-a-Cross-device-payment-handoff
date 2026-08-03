import { AppError } from "./app.error";
import { HTTP_STATUS, ERROR_MESSAGES } from "@trustpe/constants"

export class BadRequestError extends AppError {
    constructor(message: string = ERROR_MESSAGES.BAD_REQUEST) {
        super(message, HTTP_STATUS.BAD_REQUEST);
    }
}