import "dotenv/config";
import "colors";
import app from "./express-app";
import { createHttpServer } from "./http-server";
import { checkDbConnection } from "./helper/db";


(async () => {
  try {
    await checkDbConnection();
    const httpServer = createHttpServer(app);

    const PORT: number = Number(process.env.PORT) || 3000;
    const HOST: string = process.env.HOST || "localhost";

    await new Promise<void>((resolve) => httpServer.listen(PORT, resolve));

    console.log(`Server running on http://${HOST}:${PORT}`.bgCyan.bgMagenta);
  } catch (error: any) {
    console.error("Internal Server Error:", error.message);
  }
})();
