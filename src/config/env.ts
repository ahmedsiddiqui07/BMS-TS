import dotenv from "dotenv";
import { AppConfig, Config, DatabaseConfig, GoogleConfig, JWTConfig, MailConfig } from "../types/interface";
import { JwtExpires } from "../types/type";
const node_env = process.env.NODE_ENV || "local";
dotenv.config({ path: `.env.${node_env}` });


// App config
export const appConfig: AppConfig = {
  nodeEnv: process.env.NODE_ENV || "local",
  port: Number(process.env.PORT) || 3000,
  host: process.env.HOST || "localhost",
};

// Database config
export const databaseConfig: DatabaseConfig = {
  user: process.env.DB_USER || "",
  host: process.env.DB_HOST || "",
  name: process.env.DB_NAME || "",
  password: process.env.DB_PASSWORD || "",
  port: Number(process.env.DB_PORT) || 5432,
};

// JWT config
export const jwtConfig: JWTConfig = {
  secretKey: process.env.JWT_SECRET_KEY || "",
  expires: (process.env.JWT_EXPIRES || "1d") as JwtExpires,
  refreshTokenSecret: process.env.JWT_REFRESH_TOKEN_SECRET || "",
  refreshExpires:(process.env.JWT_REFRESH_EXPIRES || "7d") as JwtExpires,
};

// Mail config
export const mailConfig: MailConfig = {
  host: process.env.MAIL_HOST || "",
  port: Number(process.env.MAIL_PORT) || 1025,
  from: process.env.MAIL_FROM || "",
  auth: process.env.MAIL_AUTH || null
};

// Google OAuth config
export const googleConfig: GoogleConfig = {
  clientId: process.env.GOOGLE_CLIENT_ID || "",
  clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
  callbackUrl: process.env.GOOGLE_CALLBACK_URL || "",
};

export const config: Config = {
  app: appConfig,
  database: databaseConfig,
  jwt: jwtConfig,
  mail: mailConfig,
  google: googleConfig,
};
