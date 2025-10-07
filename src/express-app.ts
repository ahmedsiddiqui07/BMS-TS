// src/express-app.ts
import express, { Application, Request, Response } from "express";

import { globalErrorHandler } from "./middlewares/globalError";
import rateLimit from "express-rate-limit";
import passport from "./config/passport";
import helmet from "helmet";
import path from "path";
import morgan from "morgan";
import cors from "cors";
import mainRouter from "./routes/route";
import { RATE_LIMIT } from "./constants/constant";

function setUpApp(): Application {
  const app: Application = express();

  // Security headers
  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
    })
  );

  // Rate limiting
  app.use(
    rateLimit({
      windowMs: RATE_LIMIT.WINDOW_MS,
      max: RATE_LIMIT.MAX_REQUESTS,
      message: RATE_LIMIT.MESSAGE,
    })
  );

  // Passport
  app.use(passport.initialize());

  // CORS
  app.use(cors({ origin: "*", credentials: true }));

  // Body parser
  app.use(express.json());

  // Logger
  app.use(
    morgan(":method :url :status :res[content-length] - :response-time ms")
  );

  // Static files
  app.use(express.static(path.join(__dirname, "../public")));

  // API routes
  app.use("/api", mainRouter);

  // Root route
  app.get("/", (req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, "./public", "index.html"));
  });

  // Error handler
  app.use(globalErrorHandler);

  return app;
}

export default setUpApp();
