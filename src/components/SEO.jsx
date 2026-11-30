import { Helmet } from "react-helmet-async";
import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl } from "../seo/routes";

/**
 * Per-page <head>. Rendered into static HTML at build time (scripts/prerender.mjs),
 * so crawlers see the correct title/description/canonical without running JS.
 *
 * Pass a route object from src/seo/routes.js as `route`, or individual props.
 */
const SEO = ({ route = {}, title, description, path, image, type = "website", noindex, schemaMarkup = null }) => {
  const t = title ?? route.title ?? SITE_NAME;
  const d = description ?? route.description;
  const p = path ?? route.path ?? "/";
  const isNoindex = noindex ?? route.noindex ?? false;
  const canonical = absoluteUrl(p);
  // Social platforms handle JPG most reliably, so default to the shared OG image.
  const img = image ?? DEFAULT_OG_IMAGE;
  const schemas = schemaMarkup ? (Array.isArray(schemaMarkup) ? schemaMarkup : [schemaMarkup]) : [];

  return (
    <Helmet>
      <title>{t}</title>
      {d && <meta name="description" content={d} />}
      <meta
        name="robots"
        content={isNoindex ? "noindex, follow" : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"}
      />
      {!isNoindex && <link rel="canonical" href={canonical} />}

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={t} />
      {d && <meta property="og:description" content={d} />}
      <meta property="og:image" content={img} />
      <meta property="og:url" content={canonical} />
      <meta property="og:locale" content="en_US" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={t} />
      {d && <meta name="twitter:description" content={d} />}
      <meta name="twitter:image" content={img} />

      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(s)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
