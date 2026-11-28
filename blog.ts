// /blog and /blog/<slug>: the articles in blog/*.md, built once at start.
import { esc, htmlHeaders, page, site } from "./layout";

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string;
  html: string;
}

// Front matter (title, description, date as YYYY-MM-DD) between --- lines, then Markdown.
export function parsePost(slug: string, text: string): Post {
  const [, front, markdown] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text) ?? [];
  const meta = (front ? Bun.YAML.parse(front) : {}) as Record<string, unknown>;
  const { title, description, date } = meta;
  if (markdown === undefined || typeof title !== "string" || typeof description !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(String(date))) {
    throw new Error(`blog/${slug}.md: needs title, description and date (YYYY-MM-DD) front matter`);
  }
  return { slug, title, description, date: String(date), html: Bun.markdown.html(markdown) };
}

const dir = `${import.meta.dir}/blog`;
export const posts: Post[] = [];
for await (const name of new Bun.Glob("*.md").scan({ cwd: dir })) {
  posts.push(parsePost(name.slice(0, -3), await Bun.file(`${dir}/${name}`).text()));
}
posts.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

const longDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// Search engines read this; "<" is escaped so the text can never close the tag.
const jsonLd = (v: object) =>
  `<script type="application/ld+json">${JSON.stringify(v).replace(/</g, "\\u003c")}</script>`;

const headers = { ...htmlHeaders, "Cache-Control": "public, max-age=3600" };

function article(p: Post): Response {
  const url = `${site}/blog/${p.slug}`;
  const head = `<meta property="og:type" content="article">
<meta property="article:published_time" content="${p.date}">
${jsonLd({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: p.title,
  description: p.description,
  datePublished: p.date,
  author: { "@type": "Person", name: "Rohit Mahto", url: "https://github.com/rohit267" },
  publisher: { "@type": "Organization", name: "net-merge", logo: `${site}/icon.png` },
  image: `${site}/social-preview.png`,
  mainEntityOfPage: url,
})}`;
  const body = `<article>
<h1>${esc(p.title)}</h1>
<p class="meta"><time datetime="${p.date}">${longDate(p.date)}</time>, by Rohit Mahto, who makes net-merge</p>
${p.html}
</article>
<aside class="cta">
<p><strong>net-merge uses Wi-Fi, Ethernet and phone hotspots at the same time.</strong> Free and open source for
Windows, macOS and Linux. No account, no server, no VPN.</p>
<p><a class="button" href="/#install">Install net-merge</a> <a href="/blog">More articles</a></p>
</aside>`;
  return new Response(page({ title: p.title, description: p.description, path: `/blog/${p.slug}`, head }, body), { headers });
}

function index(): Response {
  const list = posts
    .map((p) => `<li><a href="/blog/${p.slug}">${esc(p.title)}</a>
<p class="meta"><time datetime="${p.date}">${longDate(p.date)}</time></p>
<p>${esc(p.description)}</p></li>`)
    .join("\n");
  const body = `<h1>Blog</h1>
<p>How to use more than one internet connection at a time, on Windows, macOS and Linux. New here? Start with
<a href="/blog/use-two-internet-connections-at-once">how to use two internet connections at the same time</a>.</p>
<ul class="posts">
${list}
</ul>`;
  return new Response(
    page({ title: "net-merge blog: using two internet connections at once", description: "Guides to combining Wi-Fi, Ethernet and phone hotspots on Windows, macOS and Linux.", path: "/blog" }, body),
    { headers },
  );
}

export const blogRoutes: Record<string, Response> = {
  "/blog": index(),
  ...Object.fromEntries(posts.map((p) => [`/blog/${p.slug}`, article(p)])),
};
