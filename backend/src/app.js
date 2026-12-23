import express from "express";
import { config } from "./config/env.js";
import { corsMiddleware } from "./middleware/cors.js";
import { errorHandler, notFoundHandler } from "./middleware/error-handler.js";
import opportunitiesRoutes from "./routes/opportunities.routes.js";
import hcAuthRoutes from "./routes/hc-auth.routes.js";
import hcRoutes from "./routes/hc.routes.js";
import applicantAuthRoutes from "./routes/applicant-auth.routes.js";
import applicantApplicationRoutes from "./routes/applicant-application.routes.js";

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
  app.use("/api/v1/auth", applicantAuthRoutes);
  app.use("/api/v1/applications", applicantApplicationRoutes);
  app.use("/api/v1/hc/auth", hcAuthRoutes);
  app.use("/api/v1/hc", hcRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);

  app.locals.config = config;
  return app;
}
