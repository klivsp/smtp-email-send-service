import createTransporter from "../config/mail.config";
import { EmailServiceOptions } from "../types/email.types";

const buildEmailBody = (name?: string): string => {
  const customerLine = name
    ? `<p>Customer: ${name}</p>`
    : "";

  return `
    <p>A signed form has been submitted.</p>
    ${customerLine}
    <p>The signed PDF is attached.</p>
  `.trim();
};

export const sendPdfEmail = async (options: EmailServiceOptions): Promise<void> => {
  const { to, name, pdfBuffer, fileName } = options;

  const transporter = createTransporter();

  const mailOptions = {
    from: process.env.FROM_EMAIL,
    to,
    subject: "Signed Form Submission",
    html: buildEmailBody(name),
    attachments: [
      {
        filename: fileName,
        content: pdfBuffer,
        contentType: "application/pdf",
      },
    ],
  };

  await transporter.sendMail(mailOptions);
};
