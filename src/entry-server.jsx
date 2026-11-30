// Build-time renderer used by scripts/prerender.mjs. Never shipped to browsers.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import createEmotionServer from "@emotion/server/create-instance";
import App from "./App.jsx";

export { routes, NOT_FOUND, SITE_URL } from "./seo/routes.js";

export function render(url) {
  const cache = createCache({ key: "css" });
  const { extractCriticalToChunks, constructStyleTagsFromChunks } = createEmotionServer(cache);
  const helmetContext = {};

  const html = renderToString(
    <CacheProvider value={cache}>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </CacheProvider>
  );

  const styles = constructStyleTagsFromChunks(extractCriticalToChunks(html));
  const { helmet } = helmetContext;
  const head = [helmet.title, helmet.meta, helmet.link, helmet.script].map((t) => t.toString()).join("\n");

  return { html, head, styles };
}
