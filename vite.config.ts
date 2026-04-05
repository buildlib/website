import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const repoRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: /^@buildlib\/file-explorer-widget$/,
        replacement: path.resolve(
          repoRoot,
          "..",
          "buildlib",
          "packages",
          "file-explorer-widget",
          "src",
          "index.ts",
        ),
      },
      {
        find: /^@buildlib\/help-tooltip$/,
        replacement: path.resolve(
          repoRoot,
          "..",
          "buildlib",
          "packages",
          "help-tooltip",
          "src",
          "index.ts",
        ),
      },
    ],
  },
});
