import { Request, Response, NextFunction } from "express";
import { verify } from "jsonwebtoken";
import { logger } from "../config/logger";
import { ResponseHandler } from "../responses/responseHandler";
import { ERROR_MESSAGES, HTTP_STATUS } from "@trustpe/constants";
import { userRepository } from "../modules/user/container";
import { JwtPayload } from "../types";

export const authHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const authHeader = req.headers.authorization;

        logger.info(`Authorization header: ${authHeader}`);

        if (!authHeader?.startsWith("Bearer ")) {
            return ResponseHandler.error(
                res,
                HTTP_STATUS.UNAUTHORIZED,
                ERROR_MESSAGES.UNAUTHORIZED
            );
        }

        const token = authHeader.split(" ")[1];
        logger.info(`Extracted token: ${token}`);

        const decoded = verify(token, process.env.JWT_SECRET!) as JwtPayload;
        logger.info(`Decoded token: ${JSON.stringify(decoded)}`);

        // Re-verify the user still exists and is active against the database
        const user = await userRepository.findByEmail(decoded.email);
        logger.info(`User found in database: ${user ? 'Yes' : 'No'}`);

        if (!user || !user.isActive) {
            logger.warn(`User not found or inactive: ${decoded.email}`);
            return ResponseHandler.error(
                res,
                HTTP_STATUS.UNAUTHORIZED,
                ERROR_MESSAGES.UNAUTHORIZED
            );
        }
        logger.info(`User is active: ${user.email}`);

        req.user = user as typeof user & { _id: string };
        logger.info(`User attached to request: ${JSON.stringify(req.user)}`);

        next();
    } catch (error) {
        logger.error("Invalid token");

        return ResponseHandler.error(
            res,
            HTTP_STATUS.UNAUTHORIZED,
            ERROR_MESSAGES.UNAUTHORIZED
        );
    }
};