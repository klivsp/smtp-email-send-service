export interface SendPdfEmailRequest {
  email: string;
  name?: string;
}

export interface EmailServiceOptions {
  to: string;
  name?: string;
  pdfBuffer: Buffer;
  fileName: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
}
