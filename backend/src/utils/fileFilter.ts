import { Request } from "express";
import { FileFilterCallback } from "multer";

export const fileFilter = (
  req: Request,
  file: Express.Multer.File,
  cb: FileFilterCallback,
) => {
  // Regex to allow only specific image types
  if (file.mimetype.match(/\/(jpg|jpeg|png|webp)$/)) {
    cb(null, true);
  } else {
    cb(new Error("Unsupported file format. Please upload JPG, PNG, or WebP."));
  }
};