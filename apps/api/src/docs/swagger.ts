import swaggerUi from "swagger-ui-express";
import type { RequestHandler } from "express";
import { openApiDocument } from "./openapi";

export const swaggerServe: RequestHandler[] = swaggerUi.serve;
export const swaggerUiHandler: RequestHandler = swaggerUi.setup(openApiDocument);