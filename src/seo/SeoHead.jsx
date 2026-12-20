import { Helmet } from "react-helmet-async";
import { headTags, jsonLdString } from "./headTags";

/**
 * Writes a page's title, description, canonical link, Open Graph / Twitter tags and
 * structured data into <head>. `seo` comes from pageSeo(), serviceSeo() or projectSeo().
 * The same tags are written into the HTML at build time by scripts/prerender.mjs.
 */
export default function SeoHead({ seo }) {
  return (
    <Helmet>
      <title>{seo.title}</title>
      {headTags(seo).map(({ tag, key, attrs }) => (tag === "link" ? <link key={key} {...attrs} /> : <meta key={key} {...attrs} />))}
      {seo.jsonLd && <script type="application/ld+json">{jsonLdString(seo.jsonLd)}</script>}
    </Helmet>
  );
}
