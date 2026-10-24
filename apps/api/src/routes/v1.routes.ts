import { Router } from "express";
const v1Routes: Router = Router();
import userRoutes from '../modules/user/routes/user.route';
import deviceRoutes from '../modules/device/routes/device.route';
import pairRoutes from '../modules/pairing/routes/pairing.route';
import paymentRoutes from "../modules/payments/routes/payment.route"

v1Routes.use("/user", userRoutes);
v1Routes.use("/device", deviceRoutes);
v1Routes.use("/pairing", pairRoutes);
v1Routes.use("/payments", paymentRoutes)

export default v1Routes;