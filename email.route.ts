import { Router, Request, Response, NextFunction } from "express";
import upload from "../middleware/upload.middleware";
import { sendPdfEmailHandler } from "../controllers/email.controller";

const router = Router();

// Multer error handler for this route
const handleUpload = (req: Request, res: Response, next: NextFunction) => {
  upload.single("pdf")(req, res, (err) => {
    if (err) {
      const message =
        err.message === "Only PDF files are allowed"
          ? err.message
          : err.code === "LIMIT_FILE_SIZE"
          ? "PDF file must not exceed 10MB"
          : "File upload error";

      const status = err.message === "Only PDF files are allowed" || err.code === "LIMIT_FILE_SIZE"
        ? 400
        : 500;

      res.status(status).json({ success: false, message });
      return;
    }
    next();
  });
};

// POST /api/email/send-pdf
router.post("/send-pdf", handleUpload, sendPdfEmailHandler);

export default router;
