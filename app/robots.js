import { BRAND } from "../lib/siteContent";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${BRAND.url}/sitemap.xml`,
  };
}
