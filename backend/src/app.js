import express from "express";
import { config } from "./config/env.js";
import { corsMiddleware } from "./middleware/cors.js";
import { errorHandler, notFoundHandler } from "./middleware/error-handler.js";
import opportunitiesRoutes from "./routes/opportunities.routes.js";

export function createApp() {
  const app = express();

  app.disable("x-powered-by");
  app.use(express.json({ limit: "1mb" }));
  app.use(corsMiddleware);

  app.get("/healthz", (_request, response) => {
    response.status(200).json({ status: "ok", service: "bmc-recruitment-public-api" });
  });

  app.get("/readyz", (_request, response) => {
    response.status(200).json({ status: "ready" });
  });

  app.use("/api/v1", opportunitiesRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);

  app.locals.config = config;
  return app;
}
