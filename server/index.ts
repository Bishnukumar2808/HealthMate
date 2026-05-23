import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";

const app = express();
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: false, limit: "5mb" }));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = status === 500 ? "Internal Server Error" : err.message;

    // Log complete stack trace internally for debugging
    log(`Exception caught: ${err.message || err}\n${err.stack || ""}`, "server");

    // Return sanitized message avoiding trace disclosure
    res.status(status).json({ message });
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // In serverless environments (like Vercel), the platform handles bindings.
  // We only invoke listen() during local development.
  if (process.env.VERCEL !== "1") {
    const port = parseInt(process.env.PORT || '5000', 10);
    // On Windows, bind to 127.0.0.1 by default to prevent ENOTSUP or socket issues.
    // Otherwise, bind to 0.0.0.0 to listen on all interfaces.
    const host = process.platform === "win32" ? "127.0.0.1" : "0.0.0.0";

    server.on("error", (error: any) => {
      if (host === "0.0.0.0" && (error.code === "ENOTSUP" || error.code === "EADDRINUSE")) {
        log(`Failed to bind to 0.0.0.0:${port} (${error.code}). Retrying on 127.0.0.1:${port}...`, "server");
        server.listen({
          port,
          host: "127.0.0.1",
        }, () => {
          log(`serving on port ${port} (localhost)`, "server");
        });
      } else {
        log(`Server startup error: ${error.message || error}`, "server");
        process.exit(1);
      }
    });

    server.listen({
      port,
      host,
    }, () => {
      log(`serving on port ${port} (${host})`);
    });
  }
})();

export default app;
