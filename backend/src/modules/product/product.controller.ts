import { Request, Response } from "express";
import status from "http-status";
import { uploadToCloudinary } from "../../utils/multerUtil.js";
import {
  getAllProductByShopSchemaType,
  productCreationSchemaType,
  updateProductQuantitySchemaType,
} from "./product.validate.js";
import {
  addProductService,
  getAllProductByShopService,
  getAllProductsService,
  getProductByNameService,
  getProductWithDetails,
  updateProductQuantityService,
} from "./product.service.js";

//adding product
export const addProductController = async (req: Request, res: Response) => {
  if (!req.file || !req.userId) {
    return res.status(status.BAD_REQUEST).json({
      message: "no file provided or not active user",
    });
  }
  //   console.log(req.file)
  const { shopId } = req.params as productCreationSchemaType["params"];
  const { name, description, price, qty, category } =
    req.body as productCreationSchemaType["body"];

  //delete the previous stored image from the cloud --do it later

  //uploading to cloudinary
  const imageData = await uploadToCloudinary(req.file.buffer);
  const result = await addProductService({
    name: name,
    imageUrl: imageData.secure_url,
    imagePublicId: imageData.public_id,
    description: description,
    price: price,
    qty: qty,
    category: category,
    shopId: shopId,
  });
  if (result.length === 0) {
    res.status(status.INTERNAL_SERVER_ERROR).json({
      message: "product not inserted",
    });
  }
  res.status(status.CREATED).json({
    message: "product created",
    productData: result,
  });
};

//get products by name ?productName=
export const getProductByNameController = async (
  req: Request,
  res: Response,
) => {
  const cursor = req.query.cursor as string | undefined;
  const productName = req.query.name as string;
  const limit = 5;
  const results = await getProductByNameService(cursor, productName, limit);
  let nextCursor: string | null = null;
  if (results.length > limit) {
    results.pop();
    nextCursor = results[results.length - 1].createdAt.toISOString();
  }
  return res.status(status.OK).json({
    data: results,
    nextCursor,
  });
};

//get all products by shop id
export const getAllProductByShopController = async (
  req: Request,
  res: Response,
) => {
  const cursor = req.query.cursor as string | undefined;
  const { shopId } = req.params as getAllProductByShopSchemaType["params"];
  const limit = 10;
  const results = await getAllProductByShopService(shopId, cursor, limit);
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

export const getAllProductsController = async (req: Request, res: Response) => {
  const cursor = req.query.cursor as string | undefined;
  const limit = 10;
  const results = await getAllProductsService(cursor, limit);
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
//update quantity
export const updateProductQuantityController = async (
  req: Request,
  res: Response,
) => {
  const { shopId, productId } =
    req.params as updateProductQuantitySchemaType["params"];
  const { newQty } = req.body as updateProductQuantitySchemaType["body"];
  const result = await updateProductQuantityService(productId, shopId, newQty);
  return res.status(status.OK).json({
    message: "qty updated",
    data: result,
  });
};

export const getProductDetails = async (req: Request, res: Response) => {
  const productId = req.params.productId as string;
  if (!productId) {
    return res.status(400).json({
      success: false,
      message: "Product ID is required",
    });
  }
  const product = await getProductWithDetails(productId);
  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }
  return res.status(200).json({
    success: true,
    data: product,
  });
};
//product name update
//product description update
//product price update
