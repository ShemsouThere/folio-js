import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@folio-js/core": resolve(__dirname, "../../packages/core/src/index.ts"),
      "@folio-js/react/styles.css": resolve(__dirname, "../../packages/react/src/styles.css"),
      "@folio-js/react": resolve(__dirname, "../../packages/react/src/index.ts"),
    },
  },
  server: {
    port: 5173,
    host: "127.0.0.1",
  },
});
