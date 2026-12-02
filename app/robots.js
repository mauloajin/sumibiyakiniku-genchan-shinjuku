export const dynamic = "force-static";
const siteUrl = "https://sumibiyakiniku-genchan-shinjuku.vercel.app";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
