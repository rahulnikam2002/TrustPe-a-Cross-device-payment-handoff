/**
 * For managing the dependencies for the user module/service
 */

import { UserModel } from "../models/users.model";
import { UserService } from "../services";
import { UserController } from "../controllers/user.controller";
import { UserRepository } from "../repositories";
import { OAuth2Client } from "google-auth-library";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const userRepository = new UserRepository(UserModel);
const userService = new UserService(userRepository, googleClient);
const userController = new UserController(userService);

export { userRepository, userService, userController };
