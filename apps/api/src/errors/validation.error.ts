import { HTTP_STATUS, ERROR_MESSAGES } from "@trustpe/constants"
import { AppError } from "./app.error";

export class ValidationError extends AppError {
    constructor(message = ERROR_MESSAGES.VALIDATION_FAILED) {
        super(message, HTTP_STATUS.BAD_REQUEST);
    }
}