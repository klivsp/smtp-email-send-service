import multer, { FileFilterCallback } from "multer";
import { Request } from "express";

const MAX_PDF_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

const fileFilter = (
  _req: Request,
  file: Express.Multer.File,
  cb: FileFilterCallback
) => {
  if (file.mimetype !== "application/pdf") {
    return cb(new Error("Only PDF files are allowed"));
  }
  cb(null, true);
};

const upload = multer({
  storage: multer.memoryStorage(), // Keep PDF in memory as Buffer
  limits: {
    fileSize: MAX_PDF_SIZE_BYTES,
  },
  fileFilter,
});

export default upload;
