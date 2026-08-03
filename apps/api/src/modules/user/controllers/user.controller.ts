import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@trustpe/constants";
import { UserResponseDto } from "../dto";
import { IUserService } from "../services";
import { NextFunction, Request, Response } from "express";
import { ResponseHandler } from "../../../responses/responseHandler";
import { logger } from "../../../config/logger";
import { sign, SignOptions } from "jsonwebtoken";

export class UserController {
    constructor(
        private readonly userService: IUserService
    ) { }

    async registerUser(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            logger.info("Registering user with data");
            const user = await this.userService.createUser(req.body)

            logger.info("User registered successfully", user);

            ResponseHandler.success(res, 201, user, SUCCESS_MESSAGES.USER_CREATED)
        }
        catch (error) {
            next(error);
        }
    }

    loginUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            logger.info("Logging in user with data");
            const user = await this.userService.loginUser(req.body)

            logger.info("User logged in successfully");
            ResponseHandler.success(res, 200, user, SUCCESS_MESSAGES.USER_LOGGED_IN)
        }
        catch (error) {
            next(error);
        }
    }

    loginWithGoogle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { googleToken } = req.body;
            logger.info("Logging in user with Google token");
            const user = await this.userService.loginWithGoogle(googleToken);

            logger.info("User logged in successfully with Google");
            ResponseHandler.success(res, 200, user, SUCCESS_MESSAGES.USER_LOGGED_IN)
        }
        catch (error) {
            next(error);
        }
    }
}