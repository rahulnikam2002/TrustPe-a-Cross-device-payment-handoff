import mongoose from "mongoose";
import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

import { AppError } from "../errors";
import { HTTP_STATUS, ERROR_MESSAGES } from "@trustpe/constants";

export const errorHandler = (
    error: unknown,
    req: Request,
    res: Response,
    next: NextFunction
) => {

    /**
     * Custom application errors
     */
    if (error instanceof AppError) {
        return res.status(error.statusCode).json({
            success: false,
            message: error.message,
        });
    }

    /**
     * Zod validation
     */
    if (error instanceof ZodError) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
            success: false,
            message: ERROR_MESSAGES.VALIDATION_FAILED,
            errors: error.issues,
        });
    }

    /**
     * Mongo duplicate key
     */
    if (
        error instanceof mongoose.mongo.MongoServerError &&
        error.code === 11000
    ) {
        const field = Object.keys(error.keyPattern)[0];

        return res.status(HTTP_STATUS.CONFLICT).json({
            success: false,
            message: `${field} already exists.`,
        });
    }

    /**
     * Unknown error
     */
    console.error(error);

    return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: ERROR_MESSAGES.INTERNAL_SERVER_ERROR,
    });
};