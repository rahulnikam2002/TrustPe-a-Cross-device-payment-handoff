import { HTTP_STATUS, ERROR_MESSAGES } from "@trustpe/constants"
import { AppError } from "./app.error";

export class ForbiddenError extends AppError {
    constructor(message = ERROR_MESSAGES.FORBIDDEN) {
        super(message, HTTP_STATUS.FORBIDDEN);
    }
}