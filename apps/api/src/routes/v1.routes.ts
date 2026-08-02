import { Router } from "express";
const v1Routes: Router = Router();
import deviceRoutes from '../modules/device/routes/routes';
import userRoutes from '../modules/user/routes/user.route';

v1Routes.use("/device", deviceRoutes);
v1Routes.use("/user", userRoutes)

export default v1Routes;