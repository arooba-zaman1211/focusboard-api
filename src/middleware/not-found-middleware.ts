import type { Request, Response, NextFunction } from 'express';

export const notFound = (req: Request, res: Response<{}>): void => {
    res.status(404).json({
        success: false,
        message: `Route ${req.originalUrl} not found`
    });
};

export const validateNumericId = (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
  ): void => {
    const id = Number(req.params.id);
  
    // Check if it's not an integer or is negative (rejects "abc", "1.5", "-1")
    if (!Number.isInteger(id) || id < 0) {
      res.status(400).json({ message: 'Pet ID must be a number' });
      return;
    }
  
    next();
};

export const pleaseAuth = (
    req: Request<{}, {}, {}, { password?: string }>,
    res: Response,
    next: NextFunction
  ): void => {
    const { password } = req.query;
  
    // Use === "please" for exact match, or .includes("please") for substring match
    if (typeof password === 'string' && password.toLowerCase() === 'please') {
      next();
      return;
    }
  
    res.status(401).json({ message: 'Enter the actual password' });
  };
