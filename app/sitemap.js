export const dynamic = "force-static";
const siteUrl = "https://sumibiyakiniku-genchan-shinjuku.vercel.app";

export default function sitemap() {
  return [{ url: siteUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 }];
}
