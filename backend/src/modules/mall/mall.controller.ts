import { Request, Response } from "express";
import status from "http-status";
import {
  doesMallExists,
  getAllMallsService,
  getAllUserMallsService,
  getMallByIdService,
  getMallByNameService,
  getMallOwnerAnalytics,
  mallCreation,
  updateMallNameService,
  UploadMallImageService,
} from "./mall.service.js";
import {
  mallCreationBody,
  mallNameUpdateType,
  mallSearchSchemaType,
} from "./mall.validate.js";
import { uploadToCloudinary } from "../../utils/multerUtil.js";

export const getMallByIdController = async (req: Request, res: Response) => {
  const mallId = req.params.mallId as string;
  if (!mallId) {
    return res.status(status.BAD_REQUEST).json({
      message: "mall id not provided",
    });
  }
  const [result] = await getMallByIdService(mallId);
  if (!result) {
    return res.status(status.NO_CONTENT).json({
      message: "not found",
    });
  }
  return res.status(status.OK).json({
    message: "mall data",
    data: result,
  });
};

export const createMallController = async (req: Request, res: Response) => {
  if (!req.userId) {
    return res.status(status.UNAUTHORIZED).json({
      message: "unauthorized",
    });
  }
  //take inputs like name,location
  const { name, location, about } = req.body as mallCreationBody["body"];
  //check if mall already exists of this name
  const exists = await doesMallExists(name);
  if (exists) {
    return res.status(status.CONFLICT).json({
      message: "mall already exists with this name try another name",
    });
  }
  //create mall in db
  const jsonMallData = await mallCreation({
    name: name,
    location: location,
    ownerId: req.userId,
    about: about,
  });
  //return the mall
  return res
    .status(status.OK)
    .json({ message: "mall created successfullly", mallDetails: jsonMallData });
};

//getAllUserMalls, here we are going to use pagination
export const getAllUserMalls = async (req: Request, res: Response) => {
  if (!req.userId) {
    return res.status(status.UNAUTHORIZED).json({
      message: "unauthorized missing user id",
    });
  }
  //getting cursor from the query string
  const cursor = req.query.cursor as string | undefined;
  //setting limit
  const limit = 10;
  const results = await getAllUserMallsService(cursor, limit, req.userId);
  //setting next Cursor for next requests
  let nextCursor: string | null = null;
  if (results.length > limit) {
    results.pop();
    const lastItem = results[results.length - 1];
    nextCursor = `${lastItem.createdAt.toISOString()}_${lastItem.id}`;
  }
  return res.status(status.OK).json({
    data: results,
    nextCursor,
  });
};

//getting all malls
export const getAllMallsController = async (req: Request, res: Response) => {
  //getting all user malls
  const cursor = req.query.cursor as string | undefined;
  const limit = 10;
  const results = await getAllMallsService(cursor, limit);
  let nextCursor: string | null = null;
  if (results.length > limit) {
    results.pop();
    const lastItem = results[results.length - 1];
    nextCursor = `${lastItem.createdAt.toISOString()}_${lastItem.id}`;
  }
  return res.status(status.OK).json({
    data: results,
    nextCursor,
  });
};

//updating the mall name
export const updateMallNameController = async (req: Request, res: Response) => {
  if (!req.userId) {
    return res.status(status.UNAUTHORIZED).json({
      message: "unauthorized",
    });
  }
  const { mallId, newMallName } = req.params as mallNameUpdateType["params"];
  const result = await updateMallNameService(req.userId, mallId, newMallName);
  if (result.length === 0) {
    return res.status(status.INTERNAL_SERVER_ERROR).json({
      message: "name field not updated",
    });
  }
  return res.status(status.OK).json({
    message: "mall name updated",
    newMallData: result[0].newMallName,
  });
};

//searching malls by name
export const mallSearchController = async (req: Request, res: Response) => {
  const { name } = req.query as mallSearchSchemaType["query"];
  const result = await getMallByNameService(name);
  if (result.length === 0) {
    return res.status(status.NOT_FOUND).json({
      message: "no mall found with this name",
      data: [],
    });
  }
  return res.status(status.OK).json({
    message: "malls found",
    data: result,
  });
};

//uploading the image for the mall
export const MallImageUploadController = async (
  req: Request,
  res: Response,
) => {
  if (!req.file || !req.userId) {
    return res.status(status.BAD_REQUEST).json({
      message: "no file provided or not active user",
    });
  }
  const mallId = req.params.mallId as string;
  //delete the previous stored image from the cloud --do it later

  //uploading to cloudinary
  const result = await uploadToCloudinary(req.file.buffer);
  await UploadMallImageService(
    mallId,
    req.userId,
    result.secure_url,
    result.public_id,
  );
  return res.status(status.OK).json({
    message: "mall image uploaded successfully",
    imageUrl: result.secure_url,
  });
};

export const getMallDashboardAnalytics = async (
  req: Request,
  res: Response,
) => {
  const ownerId = req.userId; // From auth middleware
  if (!ownerId)
    return res.status(status.UNAUTHORIZED).json({ message: "Unauthorized" });

  const data = await getMallOwnerAnalytics(ownerId);

  return res.status(status.OK).json({
    success: true,
    message: "Mall analytics fetched",
    data,
  });
};
