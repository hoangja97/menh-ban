import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts", "packages/**/tests/**/*.test.ts"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@tuvi-engine": path.resolve(__dirname, "./packages/tuvi-engine/src"),
      "@interpretation-engine": path.resolve(__dirname, "./packages/interpretation-engine/src"),
      "@ai-assistant": path.resolve(__dirname, "./packages/ai-assistant/src"),
    },
  },
});
