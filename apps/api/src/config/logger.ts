import { createLogger } from "@trustpe/logger";

export const logger = createLogger(process.env.LOG_LEVEL as any ?? "info", process.env.ENVIRONMENT as any ?? "development");