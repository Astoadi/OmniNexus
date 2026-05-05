import { Request, Response } from "express";
import status from "http-status";
import { updateRoleBody } from "../auth/auth.validation.js";
import {
  doesUserExists,
  getUserProfileService,
  userRoleUpdateService,
} from "./user.service.js";

export const userRoleUpdateController = async (req: Request, res: Response) => {
  const id = req.userId;
  if (!id) {
    return res.status(status.UNAUTHORIZED).json({ message: "Unauthorized" });
  }
  //check if this user exists
  const exists = await doesUserExists(id);
  if (!exists) {
    return res
      .status(status.NOT_FOUND)
      .json({ message: "no valid user found" });
  }
  //take the input newRole
  const { role: newUserRole } = req.body as updateRoleBody["body"];
  const { id: userIdToUpdate } = req.params as updateRoleBody["params"];
  if (!userIdToUpdate) {
    return res.status(status.BAD_REQUEST).json({ message: "bad request body" });
  }
  //update the user role
  const jsonData = await userRoleUpdateService(newUserRole, userIdToUpdate);
  //return the new updated user
  return res.status(status.OK).json({
    message: "role updated",
    updatedUser: jsonData[0],
  });
};

export const getUserProfileController = async (req: Request, res: Response) => {
  if (!req.userId) {
    return res.status(status.UNAUTHORIZED).json({
      message: "not authorized",
    });
  }
  const userId = req.userId;
  const [result] = await getUserProfileService(userId);
  if (!result) {
    return res.status(status.NOT_FOUND).json({
      message: "no profile found",
    });
  }
  return res.status(status.OK).json({
    message: "profile found",
    data: result,
  });
};
