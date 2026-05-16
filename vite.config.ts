// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// @cloudflare/vite-plugin builds from this — wrangler.jsonc main alone is insufficient.
import fs from "node:fs";
import path from "node:path";

function tryReadFile(filePath: string): string | undefined {
  try {
    return fs.readFileSync(filePath, "utf-8");
  } catch {
    return undefined;
  }
}

const certDir = path.resolve(__dirname, ".certs");
const keyPath = path.join(certDir, "dev.key");
const certPath = path.join(certDir, "dev.crt");

const httpsKey = tryReadFile(keyPath);
const httpsCert = tryReadFile(certPath);

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
});


