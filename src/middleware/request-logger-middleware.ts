import type { Request, Response, NextFunction } from 'express';

export const requestLogger = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const start = Date.now();

    // Wait until Express finishes sending the response so we have the final statusCode
    res.on('finish', () => {
        const duration = Date.now() - start;
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
    });

    // Pass control to the next middleware or route (crucial!)
    next();
};
