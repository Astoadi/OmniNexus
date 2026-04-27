import { NextFunction, Request, Response } from "express";
import { userRoles } from "../types/user.interface.js";
import status from "http-status";

export const authorize =
  (allowedUsers: Array<userRoles>) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userRole = req.userRole;
      if (!userRole) {
        return res.status(status.BAD_REQUEST).json({
          message: "user role not defined",
        });
      }
      const isAllowed = allowedUsers.includes(userRole as userRoles);
      if (!isAllowed) {
        return res.status(status.FORBIDDEN).json({
          message: `Forbidden: You do not have the required permissions`,
        });
      }
      next();
    } catch (error) {
      return res.status(status.INTERNAL_SERVER_ERROR).json({
        message: "unexpected error",
      });
    }
  };
