import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const root = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(root, "../../data");

function serveData() {
  const send = (req, res, next) => {
    const url = decodeURIComponent((req.url || "").split("?")[0]);
    if (!url.startsWith("/data/")) return next();
    const rel = url.slice("/data/".length);
    if (!rel || rel.split("/").includes("..")) {
      res.statusCode = 400;
      res.end("Bad path");
      return;
    }
    const file = path.resolve(dataDir, rel);
    const base = path.resolve(dataDir);
    if (file !== base && !file.startsWith(base + path.sep)) {
      res.statusCode = 400;
      res.end("Bad path");
      return;
    }
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
      res.statusCode = 404;
      res.end("Not found");
      return;
    }
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    fs.createReadStream(file).pipe(res);
  };
  return {
    name: "minds-data",
    configureServer(server) { server.middlewares.use(send); },
    configurePreviewServer(server) { server.middlewares.use(send); },
    closeBundle() {
      fs.cpSync(dataDir, path.resolve(root, "dist/data"), { recursive: true });
    },
  };
}

export default defineConfig({
  plugins: [react(), serveData()],
  server: { port: 5173 },
});
