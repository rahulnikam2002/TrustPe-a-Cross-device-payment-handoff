import pino from "pino";

type Environment = "development" | "production" | "test";
type LogLevel = "trace" | "debug" | "info" | "warn" | "error" | "fatal";

export const createLogger = (level: LogLevel, environment: Environment) => {
    return pino({
        level,
        transport: environment === "development" ? {
            target: "pino-pretty",
            options: {
                colorize: true,
                translateTime: "SYS:standard",
                ignore: "pid,hostname"
            }
        } : undefined,
        timestamp: pino.stdTimeFunctions.isoTime,
    })
}