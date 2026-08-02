import { HTTP_STATUS, ERROR_MESSAGES } from "@trustpe/constants"
import { AppError } from "./app.error";

export class UnauthorizedError extends AppError {
    constructor(message = ERROR_MESSAGES.UNAUTHORIZED) {
        super(message, HTTP_STATUS.UNAUTHORIZED);
    }
}