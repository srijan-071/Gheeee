import fs from "node:fs";
import path from "node:path";

export interface ParsedBlogPost {
  slug: string;
  title: string;
  author: string;
  publishedAt: Date;
  excerpt: string;
  contentHtml: string;
  coverImage: string;
}

function decodeXmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function cleanWordHtml(rawHtml: string): string {
  let html = rawHtml
    .replace(/<meta[^>]*>/gi, "")
    .replace(/<\/?div[^>]*>/gi, "")
    .replace(/\s+class="[^"]*"/gi, "")
    .replace(/\s+data-[a-z-]+=(?:"[^"]*"|'[^']*')/gi, "")
    .replace(/\s+aria-[a-z-]+=(?:"[^"]*"|'[^']*')/gi, "")
    .replace(/\s+role="[^"]*"/gi, "")
    .replace(/\s+lang="[^"]*"/gi, "")
    .replace(/\s+start="[^"]*"/gi, "");

  // Collapse spans without losing bold or underline structure
  for (let i = 0; i < 4; i++) {
    html = html.replace(/<span>([\s\S]*?)<\/span>/gi, "$1");
  }

  return html
    .replace(/<p>\s*(?:&nbsp;|\u00a0|\s)*<\/p>/gi, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function stripTagsToExcerpt(html: string, maxLen = 180): string {
  const text = html
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen).replace(/\s+\S*$/, "") + "...";
}

export function loadBlogPostsFromFiles(prismaDir: string): ParsedBlogPost[] {
  const atomPath = path.join(prismaDir, "blogs.atom");
  const sitemapPath = path.join(prismaDir, "articles-sitemap.xml");

  const atomXml = fs.readFileSync(atomPath, "utf8");
  const sitemapXml = fs.existsSync(sitemapPath)
    ? fs.readFileSync(sitemapPath, "utf8")
    : "";

  const imageMap = new Map<string, string>();
  const urlBlockRegex = /<url>([\s\S]*?)<\/url>/g;
  let uMatch: RegExpExecArray | null;
  while ((uMatch = urlBlockRegex.exec(sitemapXml)) !== null) {
    const block = uMatch[1];
    const locMatch = block.match(/<loc>\s*([\s\S]*?)\s*<\/loc>/);
    const imgMatch = block.match(/<image:loc>\s*([\s\S]*?)\s*<\/image:loc>/);
    if (locMatch && imgMatch) {
      const urlClean = locMatch[1].replace(/\s+/g, "");
      const imgClean = imgMatch[1].replace(/\s+/g, "");
      const slug = urlClean.split("/blogs/news/")[1];
      if (slug && imgClean) {
        imageMap.set(slug, imgClean);
      }
    }
  }

  const posts: ParsedBlogPost[] = [];
  const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;
  let eMatch: RegExpExecArray | null;
  while ((eMatch = entryRegex.exec(atomXml)) !== null) {
    const entry = eMatch[1];
    const idMatch = entry.match(/<id>\s*([\s\S]*?)\s*<\/id>/);
    const pubMatch = entry.match(/<published>\s*([\s\S]*?)\s*<\/published>/);
    const titleMatch = entry.match(/<title>\s*([\s\S]*?)\s*<\/title>/);
    const authorMatch = entry.match(
      /<author>[\s\S]*?<name>\s*([\s\S]*?)\s*<\/name>[\s\S]*?<\/author>/
    );
    const contentMatch = entry.match(
      /<content[^>]*>\s*(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?\s*<\/content>/
    );

    if (!idMatch || !titleMatch || !contentMatch) continue;
    const rawId = idMatch[1].trim();
    const slug = rawId.split("/blogs/news/")[1] ?? "";
    if (!slug) continue;

    const title = decodeXmlEntities(titleMatch[1].trim());
    const publishedAt = pubMatch ? new Date(pubMatch[1].trim()) : new Date();
    const author = authorMatch
      ? decodeXmlEntities(authorMatch[1].trim())
      : "Dev Paliwal";
    const contentHtml = cleanWordHtml(contentMatch[1]);
    const excerpt = stripTagsToExcerpt(contentHtml);
    const coverImage =
      imageMap.get(slug) ??
      "https://namonarayana.com/cdn/shop/files/Namo_Narayana_Blog_Banner.webp?v=1793003703&width=1200";

    posts.push({
      slug,
      title,
      author,
      publishedAt,
      excerpt,
      contentHtml,
      coverImage,
    });
  }

  return posts;
}
