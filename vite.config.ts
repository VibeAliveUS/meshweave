import { rmSync } from "node:fs";
import { join, resolve } from "node:path";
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

  /**
   * The umbrella data intake panel is Mo's own tool, not part of the product. It ships only in the dev
   * server (`npm run dev`) and the private build (`MESHWEAVE_PRIVATE=1`, used for the Debug iOS bundle in
   * build/web-private). `npm run build` (public web) and MeshWeave/Web (Release / TestFlight) compile it
   * out: __PRIVATE_INTAKE__ is false, so the panel markup and the dynamic import are dead code and the
   * extractor chunk is never emitted, and the queue file is removed from the output.
   */
  function stripPublicIntake(keep: boolean): Plugin {
    let outDir = "dist";
    return {
      name: "strip-public-intake",
      apply: "build",
      configResolved(config) {
        outDir = resolve(config.root, config.build.outDir);
      },
      closeBundle() {
        if (!keep) rmSync(join(outDir, "data", "umbrella-intake.json"), { force: true });
      },
    };
  }

  export default defineConfig(({ command }) => {
    const privateIntake = command === "serve" || process.env.MESHWEAVE_PRIVATE === "1";
    return {
    base: "./",
    define: { __PRIVATE_INTAKE__: JSON.stringify(privateIntake) },
    plugins: [dishPlugin(), stripPublicIntake(privateIntake)],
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
  };
});
