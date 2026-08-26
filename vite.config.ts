import { defineConfig, type Plugin } from "vite";
import { pollDishFrames } from "./scripts/dish-grpc.mjs";

function dishPlugin(): Plugin {
  return {
    name: "dish-grpc",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split("?")[0];
        if (url !== "/api/dish") return next();
        try {
          const body = await pollDishFrames();
          const json = JSON.stringify(body);
          res.statusCode = 200;
          res.setHeader("Content-Type", "application/json");
          res.setHeader("Cache-Control", "no-store");
          res.end(json);
        } catch (err) {
          res.statusCode = 200;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ ok: false, error: err instanceof Error ? err.message : "dish unreachable" }));
        }
      });
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [dishPlugin()],
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      "/api/supgp": {
        target: "https://celestrak.org",
        changeOrigin: true,
        rewrite: () =>
          "/NORAD/elements/supplemental/sup-gp.php?FILE=starlink&FORMAT=json",
      },
      "/api/gp": {
        target: "https://celestrak.org",
        changeOrigin: true,
        rewrite: () => "/NORAD/elements/gp.php?GROUP=starlink&FORMAT=json",
      },
    },
  },
  worker: {
    format: "es",
  },
});
