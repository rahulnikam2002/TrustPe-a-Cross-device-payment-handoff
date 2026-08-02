import { HTTP_STATUS, ERROR_MESSAGES } from "@trustpe/constants"
import { AppError } from "./app.error";

export class ConflictError extends AppError {
    constructor(message: string = ERROR_MESSAGES.CONFLICT) {
        super(message, HTTP_STATUS.CONFLICT);
    }
}