import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { u } from "../lib/url.js";

// A simple sitemap for Google: home, posts page and every post
export const GET: APIRoute = async ({ site }) => {
  const posts = await getCollection("posts");
  const urls = [
    ...["", "/sv", "/da"].flatMap(pre => ["/", "/about/", "/services/", "/work/", "/contact/"].map(p => ({ loc: pre + p, lastmod: undefined as string | undefined }))),
    { loc: "/posts/", lastmod: undefined as string | undefined },
    ...posts.map(p => ({ loc: `/posts/${p.id}/`, lastmod: p.data.date.toISOString().slice(0, 10) })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(x => `  <url><loc>${new URL(u(x.loc), site)}</loc>${x.lastmod ? `<lastmod>${x.lastmod}</lastmod>` : ""}</url>`).join("\n")}
</urlset>`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
};
