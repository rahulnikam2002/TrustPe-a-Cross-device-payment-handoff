import { Router } from "express";
const v1Routes: Router = Router();
import userRoutes from '../modules/user/routes/user.route';
import deviceRoutes from '../modules/device/routes/device.route';

v1Routes.use("/user", userRoutes);
v1Routes.use("/device", deviceRoutes);

export default v1Routes;