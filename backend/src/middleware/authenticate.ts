import { NextFunction, Request, Response } from "express";
import status from "http-status";
import jwt from "jsonwebtoken";
import { jwtTokenPayload } from "../types/jwtPayload.js";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
      userRole?: string;
    }
  }
}
export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers["authorization"];
  const accessToken = authHeader && authHeader.split(" ")[1]; // Standard "Bearer <token>"
  const refreshToken = req.cookies["refreshToken"];
  const secret = process.env.JWT_SECRET || "secret";

  if (!accessToken) {
    return res.status(status.UNAUTHORIZED).json({ message: "Access Denied" });
  }

  // 1. Try validating Access Token
  try {
    const decoded = jwt.verify(accessToken, secret) as jwtTokenPayload;
    req.userId = decoded.userId;
    req.userRole = decoded.userRole;
    return next(); // Exit here! Everything is fine.
  } catch (err) {
    // If Access Token is invalid/expired, proceed to check Refresh Token
  }

  // 2. Try validating Refresh Token (if access token failed)
  if (!refreshToken) {
    return res
      .status(status.UNAUTHORIZED)
      .json({ message: "Session expired. Please login again." });
  }

  try {
    const decoded = jwt.verify(refreshToken, secret) as jwtTokenPayload;

    // Generate new Access Token
    const newAccessToken = jwt.sign(
      { userId: decoded.userId, userRole: decoded.userRole },
      secret,
      { expiresIn: "1h" },
    );

    // Attach to request so the controller can use it immediately
    req.userId = decoded.userId;
    req.userRole = decoded.userRole;

    // Send the new token in the header and proceed
    // NOTE: In many architectures, you might want to just return 401
    // and let the frontend refresh, but if you want "Silent Refresh":
    res.setHeader("Authorization", `Bearer ${newAccessToken}`);
    console.log('passed from authenticate')
    next();
  } catch (error) {
    return res
      .status(status.FORBIDDEN)
      .json({ message: "Invalid refresh token." });
  }
};
