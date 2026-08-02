import { Router } from "express";
const v1Routes: Router = Router();
import deviceRoutes from '../modules/device/routes/routes';

v1Routes.use("/device", deviceRoutes);

export default v1Routes;