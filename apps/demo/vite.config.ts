import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  // GitHub Pages serves this project from /folio-js/. Local dev and root-domain hosts keep /.
  base: process.env.VITE_BASE_PATH || "/",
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
