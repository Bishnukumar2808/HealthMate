import { defineConfig, type PluginOption } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// NOTE: vite.config.ts must export a plain object (not an async function) so that
// server/vite.ts can spread it correctly into createViteServer({ ...viteConfig }).
// Replit-specific plugins are skipped here since REPL_ID will not be set locally.
export default defineConfig({
  plugins: [react()] as PluginOption[],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    fs: {
      // Allow serving files from one level up (the project root) so
      // shared/ and server/ imports resolve correctly in dev.
      allow: [".."],
      deny: ["**/.*"],
    },
  },
});
