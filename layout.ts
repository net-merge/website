// The shell of the pages the server builds itself (changelog, blog): the home page's fonts, styles and top bar.

const fonts = [
  ["Overpass", 400, "overpass-latin-400-normal"],
  ["Overpass", 700, "overpass-latin-700-normal"],
  ["Overpass", 800, "overpass-latin-800-normal"],
  ["Overpass Mono", 400, "overpass-mono-latin-400-normal"],
]
  .map(([family, weight, file]) =>
    `@font-face{font-family:"${family}";font-weight:${weight};font-display:swap;src:url(/fonts/${file}.woff2) format("woff2")}`)
  .join("");

const styles = await Bun.file(`${import.meta.dir}/src/styles.css`).text();

// The home page's footer, so every page has the same one, with its links made to work from any path.
const footer = (/<footer class="foot">[\s\S]*<\/footer>/.exec(await Bun.file(`${import.meta.dir}/src/index.html`).text())?.[0] ?? "")
  .replaceAll("../public/", "/")
  .replaceAll('href="#', 'href="/#');

export const site = "https://net-merge.org";

// No scripts at all; JSON-LD is read by search engines, never run.
export const htmlHeaders = {
  "Content-Type": "text/html; charset=utf-8",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; font-src 'self'",
};

export function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export interface Meta {
  title: string;
  description: string;
  path: string;
  head?: string; // extra tags, already escaped
}

export function page(meta: Meta, body: string): string {
  const title = esc(meta.title);
  const description = esc(meta.description);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${site}${meta.path}">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<meta property="og:site_name" content="net-merge">
<meta property="og:url" content="${site}${meta.path}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${site}/social-preview.png">
<meta name="twitter:card" content="summary_large_image">
${meta.head ?? ""}
<style>${fonts}${styles}
.prose{max-width:46rem;padding-bottom:64px}
.prose h1{font-size:2.5rem;line-height:1.15;margin:24px 0;max-width:none}
.prose h2{margin-top:48px;border-top:1px solid var(--rule);padding-top:24px}
.prose h3{margin-top:32px}
.prose a{color:var(--green-ink)}
.prose a.button{color:var(--on-green);margin-right:12px}
.prose img{max-width:100%;height:auto;border-radius:8px}
.prose pre{background:var(--code-bg);padding:12px 16px;border-radius:8px;overflow-x:auto}
.prose pre code{padding:0;background:none}
.prose table{border-collapse:collapse;width:100%;display:block;overflow-x:auto}
.prose th,.prose td{border-bottom:1px solid var(--rule);padding:8px 12px 8px 0;text-align:left;vertical-align:top}
.prose blockquote{margin:0 0 1rem;padding-left:16px;border-left:4px solid var(--green-ink)}
.prose .meta{color:var(--muted);font-size:1rem}
.prose .posts{list-style:none;padding:0}
.prose .posts li{margin:0 0 28px}
.prose .posts a{font-weight:700;font-size:1.25rem}
.prose .cta{margin-top:48px;padding:20px 24px;border:1px solid var(--rule);border-radius:12px;background:var(--code-bg)}
</style>
</head>
<body>
<header class="top"><a class="brand" href="/"><img src="/icon.svg" alt="" width="28" height="28">net-merge</a>
<nav aria-label="Project"><a href="/">Home</a><a href="/blog">Blog</a><a href="/changelog">Changelog</a><a href="https://github.com/net-merge/net-merge">GitHub</a></nav></header>
<main class="prose">
${body}
</main>
${footer}
</body>
</html>`;
}
