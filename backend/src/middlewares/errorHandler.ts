import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../types';

export const errorHandler = (
    err: Error & { statusCode?: number },
    _req: Request,
    res: Response,
    _next: NextFunction
): void => {
    console.error('[ERROR]', err.message);
    const status = err.statusCode ?? 500;
    const response: ApiResponse = { success: false, message: err.message || 'Internal server error' };
    res.status(status).json(response);
};

export const asyncHandler = <
    P = object,
    ResBody = unknown,
    ReqBody = unknown,
    ReqQuery = object
>(
    fn: (
        req: Request<P, ResBody, ReqBody, ReqQuery>,
        res: Response,
        next: NextFunction
    ) => Promise<void>
) => {
    return (
        req: Request<P, ResBody, ReqBody, ReqQuery>,
        res: Response,
        next: NextFunction
    ): void => {
        fn(req, res, next).catch(next);
    };
};
