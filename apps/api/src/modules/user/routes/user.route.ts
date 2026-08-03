import express, { Router } from 'express';
const router: Router = express.Router();
import { userController } from '../container';
import { CreateUserSchema, GoogleLoginSchema, LoginUserSchema } from '@trustpe/schemas';
import { validate } from '../middlewares';

router.post("/register", validate(CreateUserSchema), userController.registerUser.bind(userController));
router.post("/login", validate(LoginUserSchema), userController.loginUser);
router.post("/auth/google", validate(GoogleLoginSchema), userController.loginWithGoogle);

export default router;
