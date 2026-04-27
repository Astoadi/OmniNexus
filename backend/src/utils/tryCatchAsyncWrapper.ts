import { NextFunction, Request, RequestHandler, Response } from "express";

export const tryAsyncWrapper = (func: RequestHandler): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(func(req, res, next)).catch(next);
  };
};
