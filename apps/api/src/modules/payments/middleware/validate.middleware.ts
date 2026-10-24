import { NextFunction, Request, Response } from "express";
import { ZodType } from "zod";

export const validate = (schema: ZodType) => (req: Request, _: Response, next: NextFunction): void => {
    try {
        req.body = schema.parse(req.body);
        next()
    } catch (error) {
        next(error)
    }
} 