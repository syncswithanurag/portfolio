import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import {
  DEFAULT_KEYWORDS,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  getPageMeta,
} from "./site";

export default function PageMeta() {
  const { pathname } = useLocation();
  const meta = getPageMeta(pathname);
  const canonical = `${SITE_URL}${meta.path === "/" ? "/" : meta.path}`;
  const keywords = meta.keywords ?? DEFAULT_KEYWORDS;

  return (
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Anurag Vashist" />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <link rel="canonical" href={canonical} />
      <link
        rel="alternate"
        type="text/plain"
        title="llms.txt"
        href={`${SITE_URL}/llms.txt`}
      />
      <link
        rel="alternate"
        type="text/plain"
        title="llms-full.txt"
        href={`${SITE_URL}/llms-full.txt`}
      />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:image" content={DEFAULT_OG_IMAGE} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_US" />

      <meta name="twitter:card" content="summary" />
      <meta name="twitter:url" content={canonical} />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
    </Helmet>
  );
}
