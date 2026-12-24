import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@folio-ontology/core": resolve(__dirname, "../../packages/core/src/index.ts"),
      "@folio-ontology/react/styles.css": resolve(__dirname, "../../packages/react/src/styles.css"),
      "@folio-ontology/react": resolve(__dirname, "../../packages/react/src/index.ts"),
    },
  },
  server: {
    port: 5173,
    host: "127.0.0.1",
  },
});
