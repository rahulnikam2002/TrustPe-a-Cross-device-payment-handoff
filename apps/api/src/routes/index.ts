import { Router } from "express";
const router: Router = Router();
import v1Routes from "./v1.routes";

router.use("v1", v1Routes);

export default router;