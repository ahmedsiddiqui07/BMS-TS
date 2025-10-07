import nodemailer, { SendMailOptions, SentMessageInfo } from "nodemailer";
import SMTPTransport from "nodemailer/lib/smtp-transport";
import { mailConfig } from "../config/env";

const transporter = nodemailer.createTransport({
  host: mailConfig.host,
  port: mailConfig.port,
  secure: mailConfig.port === 465,
  auth: mailConfig.auth || undefined,
} as SMTPTransport.Options);

export const email = async (
  mailOptions: SendMailOptions
): Promise<SentMessageInfo> => {
  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent:", info.response);
    return info.response;
  } catch (error) {
    console.error("Error sending email:", error);
    throw new Error("Error sending email");
  }
};
