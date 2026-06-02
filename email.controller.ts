import { Request, Response } from "express";
import { sendPdfEmail } from "../services/email.service";
import { ApiResponse } from "../types/email.types";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const sendPdfEmailHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { email, name } = req.body as { email?: string; name?: string };
  const file = req.file;

  // --- Validation ---
  if (!email || !EMAIL_REGEX.test(email)) {
    res.status(400).json({
      success: false,
      message: "A valid recipient email address is required",
    } satisfies ApiResponse);
    return;
  }

  if (!file) {
    res.status(400).json({
      success: false,
      message: "A PDF file is required",
    } satisfies ApiResponse);
    return;
  }

  if (file.mimetype !== "application/pdf") {
    res.status(400).json({
      success: false,
      message: "Uploaded file must be a PDF (application/pdf)",
    } satisfies ApiResponse);
    return;
  }

  // --- Send email ---
  try {
    await sendPdfEmail({
      to: email,
      name: name?.trim() || undefined,
      pdfBuffer: file.buffer,
      fileName: "signed-document.pdf",
    });

    res.status(200).json({
      success: true,
      message: "Email sent successfully",
    } satisfies ApiResponse);
  } catch (error) {
    console.error("[EmailController] Failed to send email:", error);

    res.status(500).json({
      success: false,
      message: "Failed to send email",
    } satisfies ApiResponse);
  }
};
