import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { FolioProvider } from "@folio-ontology/react";
import { LocalStorageCache } from "@folio-ontology/core";
import "@folio-ontology/react/styles.css";
import { App } from "./App";
import "./styles.css";

const cache = new LocalStorageCache({ prefix: "folio-js-demo:" });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FolioProvider cache={cache} locale="en-us">
      <App />
    </FolioProvider>
  </StrictMode>,
);
