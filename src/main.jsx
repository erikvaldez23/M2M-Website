import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import App from "./App.jsx";

// Same cache key as entry-server.jsx so prerendered styles are reused on hydration.
const cache = createCache({ key: "css" });

const app = (
  <StrictMode>
    <CacheProvider value={cache}>
      <HelmetProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </HelmetProvider>
    </CacheProvider>
  </StrictMode>
);

const container = document.getElementById("root");

// Pages are prerendered to static HTML at build time (scripts/prerender.mjs).
// Hydrate when that markup exists; fall back to a fresh render in `vite dev`.
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
