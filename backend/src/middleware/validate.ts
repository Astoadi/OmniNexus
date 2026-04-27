import { NextFunction, Request, Response } from "express";
import status from "http-status";
import { ZodError, ZodObject } from "zod";

export const validate =
  (schema: ZodObject) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body,
        params: req.params,
        query: req.query,
      });
      return next();
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(status.BAD_REQUEST).json({
          status: "fail",
          errors: error.issues.map((e) => ({
            path: e.path[1], // e.path[0] would be 'body'
            message: e.message,
          })),
        });
      }
      return res
        .status(status.INTERNAL_SERVER_ERROR)
        .json({ message: "Internal Server Error" });
    }
  };
