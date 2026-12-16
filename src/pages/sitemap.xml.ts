import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

// A simple sitemap for Google: home, posts page and every post
export const GET: APIRoute = async ({ site }) => {
  const posts = await getCollection("posts");
  const urls = [
    { loc: "/", lastmod: undefined },
    { loc: "/posts/", lastmod: undefined },
    ...posts.map(p => ({ loc: `/posts/${p.id}/`, lastmod: p.data.date.toISOString().slice(0, 10) })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${new URL(u.loc, site)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`).join("\n")}
</urlset>`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
};
