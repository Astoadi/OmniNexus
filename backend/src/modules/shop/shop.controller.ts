import { Request, Response } from "express";
import status from "http-status";
import {
  getMallShopsByStatusSchemaType,
  shopCreationBody,
  shopSearchSchemaType,
  shopStatusUpdateType,
} from "./shop.validate.js";
import {
  createShopService,
  doesShopExists,
  getMallShopsByMallIdService,
  getMallShopsByStatusService,
  getOwnerInventoryAnalytics,
  getOwnerPurchaseIntent,
  getShopByIdService,
  getShopByNameService,
  getUserShopsWithMallsService,
  shopStatusUpdateService,
  UploadShopImageService,
} from "./shop.service.js";
import { checkIfMallExistsById } from "../mall/mall.service.js";
import { uploadToCloudinary } from "../../utils/multerUtil.js";

export const createShop = async (req: Request, res: Response) => {
  if (!req.userId) {
    return res.status(status.UNAUTHORIZED).json({
      message: "unauthorized",
    });
  }
  //inputs name,mallid,status
  const {
    name: shopName,
    about,
    mallId,
    status: shopStatus,
  } = req.body as shopCreationBody["body"];
  //check if there is another shop with same name in that mall
  const exists = await doesShopExists(shopName, mallId);
  if (exists) {
    return res.status(status.CONFLICT).json({
      message: "shop name already exists",
    });
  }
  //check if mall exists or not
  const mallExists = await checkIfMallExistsById(mallId);
  if (!mallExists) {
    return res.status(status.NOT_FOUND).json({
      message: "mall does not exist",
    });
  }
  //creation of shop with status=pending
  const jsonShopData = await createShopService({
    ownerId: req.userId,
    about: about,
    name: shopName,
    mallId: mallId,
    status: shopStatus,
  });
  return res.status(status.OK).json({
    message: "shop created successfully",
    shopDetails: jsonShopData,
  });
};

export const getMallShopsByStatus = async (req: Request, res: Response) => {
  //checking if the user id is present
  if (!req.userId) {
    return res.status(status.UNAUTHORIZED).json({
      message: "unauthorized",
    });
  }
  //mallId(params),userid(req),status(query params)
  const { mallId } = req.params as getMallShopsByStatusSchemaType["params"];
  const { status: shopStatus } =
    req.query as getMallShopsByStatusSchemaType["query"];
  const cursor = req.query.cursor as string | undefined;
  const limit = 10;
  const result = await getMallShopsByStatusService(
    cursor,
    limit,
    shopStatus,
    mallId,
    req.userId,
  );
  let nextCursor: string | null = null;
  if (result.length > limit) {
    result.pop();
    const lastItem = result[result.length - 1];
    nextCursor = `${lastItem.createdAt.toISOString()}_${lastItem.shopId}`;
  }
  return res.status(status.OK).json({
    data: result,
    nextCursor,
  });
};

export const shopStatusUpdateController = async (
  req: Request,
  res: Response,
) => {
  if (!req.userId) {
    return res.status(status.UNAUTHORIZED).json({
      message: "unauthorized",
    });
  }
  const { mallId, shopId, newShopStatus } =
    req.params as shopStatusUpdateType["params"];
  const result = await shopStatusUpdateService(mallId, shopId, newShopStatus);
  if (result.length === 0) {
    return res.status(status.INTERNAL_SERVER_ERROR).json({
      message: "problem in updating the status",
    });
  }
  return res.status(status.OK).json({
    message: "shop status updated",
    data: result[0],
  });
};

export const shopSearchController = async (req: Request, res: Response) => {
  const { name } = req.query as shopSearchSchemaType["query"];
  const result = await getShopByNameService(name);
  if (result.length === 0) {
    return res.status(status.NOT_FOUND).json({
      message: "no shop found with this name",
      data: [],
    });
  }
  return res.status(status.OK).json({
    message: "shops found",
    data: result,
  });
};

//shop image upload
export const shopImageUploadController = async (
  req: Request,
  res: Response,
) => {
  if (!req.file || !req.userId) {
    return res.status(status.BAD_REQUEST).json({
      message: "no file provided or not active user",
    });
  }
  const shopId = req.params.shopId as string;
  //delete the previous stored image from the cloud --do it later

  //uploading to cloudinary
  const result = await uploadToCloudinary(req.file.buffer);
  await UploadShopImageService(
    shopId,
    req.userId,
    result.secure_url,
    result.public_id,
  );
  return res.status(status.OK).json({
    message: "shop image uploaded successfully",
    imageUrl: result.secure_url,
  });
};

export const getAllShopsOfUserController = async (
  req: Request,
  res: Response,
) => {
  const userId = req.userId;
  if (!userId) {
    return res.status(status.UNAUTHORIZED).json({
      message: "unauthorized",
    });
  }
  const cursor = req.query.cursor as string | undefined;
  const limit = 10;
  const result = await getUserShopsWithMallsService(cursor, limit, userId);
  let nextCursor: string | null = null;
  if (result.length > limit) {
    result.pop();
    const lastItem = result[result.length - 1];
    nextCursor = `${lastItem.createdAt.toISOString()}_${lastItem.shopId}`;
  }
  return res.status(status.OK).json({
    data: result,
    nextCursor,
  });
};

//get mall(id) shops
export const getMallShopsByMallIdController = async (
  req: Request,
  res: Response,
) => {
  //mallId(params),userid(req),status(query params)
  const mallId = req.params.mallId as string;
  const cursor = req.query.cursor as string | undefined;
  const limit = 10;
  const result = await getMallShopsByMallIdService(cursor, limit, mallId);
  let nextCursor: string | null = null;
  if (result.length > limit) {
    result.pop();
    const lastItem = result[result.length - 1];
    nextCursor = `${lastItem.createdAt.toISOString()}_${lastItem.shopId}`;
  }
  return res.status(status.OK).json({
    data: result,
    nextCursor,
  });
};

export const getShopByIdController = async (req: Request, res: Response) => {
  const shopId = req.params.shopId as string;
  const result = await getShopByIdService(shopId);
  if (!result) {
    return res.status(status.NOT_FOUND).json({
      message: "shop not found",
    });
  }
  return res.status(status.OK).json({
    message: "shop found",
    data: result,
  });
};

export const getOwnerDashboardAnalytics = async (
  req: Request,
  res: Response,
) => {
  // Extract from middleware (ensure your auth middleware sets req.userId)
  const ownerId = req.userId;

  if (!ownerId) {
    return res.status(status.UNAUTHORIZED).json({
      success: false,
      message: "User not identified",
    });
  }

  const result = await getOwnerInventoryAnalytics(ownerId);

  return res.status(status.OK).json({
    success: true,
    message: "Owner analytics fetched",
    data: result,
  });
};

export const getPurchaseIntentAnalytics = async (
  req: Request,
  res: Response,
) => {
  const ownerId = req.userId;

  if (!ownerId) {
    return res.status(status.UNAUTHORIZED).json({
      success: false,
      message: "Unauthorized",
    });
  }

  const data = await getOwnerPurchaseIntent(ownerId);

  return res.status(status.OK).json({
    success: true,
    message: "Purchase intent analytics fetched",
    data,
  });
};
