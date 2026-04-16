import { NextFunction, Response } from 'express';
import { AuthenticatedRequest } from '../types/AuthenticatedRequest';

export function mockAuth(req: AuthenticatedRequest, _res: Response, next: NextFunction): void {
  const userIdHeader = req.header('x-user-id');

  req.user = {
    id: userIdHeader && userIdHeader.trim() ? userIdHeader.trim() : 'user_1',
  };

  next();
}