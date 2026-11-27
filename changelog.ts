// /changelog: net-merge's CHANGELOG.md from GitHub, rendered here, with the download on top.

const source = "https://raw.githubusercontent.com/net-merge/net-merge/main/CHANGELOG.md";
const downloads = "https://github.com/net-merge/net-merge/releases/latest";

// The released sections only. Raw HTML in the file is shown as text: contributors edit it.
export function renderReleases(markdown: string): string {
  const released = markdown
    .split(/^(?=## \[)/m)
    .filter((part) => /^## \[\d/.test(part))
    .join("")
    .replace(/^## \[([^\]]+)\] - (\S+)/gm, "## $1 ($2)");
  return Bun.markdown.html(released, { noHtmlBlocks: true, noHtmlSpans: true });
}

let releases = "";
let fetchedAt = 0;
let fetching: Promise<void> | undefined; // shared, so a second visitor waits instead of finding nothing

// Refreshed at most once an hour; a failure keeps the old text and tries again in a minute.
async function currentReleases(): Promise<string> {
  if (Date.now() - fetchedAt >= 3_600_000) await (fetching ??= refresh().finally(() => (fetching = undefined)));
  return releases;
}

async function refresh(): Promise<void> {
  try {
    const r = await fetch(source, { signal: AbortSignal.timeout(5000) });
    if (!r.ok) throw new Error(`GitHub ${r.status}`);
    releases = renderReleases(await r.text());
    fetchedAt = Date.now();
  } catch (e) {
    console.error("changelog:", e);
    fetchedAt = Date.now() - 3_540_000;
  }
}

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

function page(body: string): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>What changed in net-merge: changelog and download</title>
<meta name="description" content="Every net-merge release, what changed in it, and where to get the newest one.">
<link rel="canonical" href="https://net-merge.org/changelog">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<style>${fonts}${styles}
.log{max-width:46rem;padding-bottom:64px}
.log h1{font-size:2.5rem;margin:24px 0}
.log h2{margin-top:48px;border-top:1px solid var(--rule);padding-top:24px}
.log a{color:var(--green-ink)}
.log a.button{color:var(--on-green);margin-right:12px}
.log code{font-family:var(--mono);background:var(--code-bg);padding:0 .25em;border-radius:4px}
</style>
</head>
<body>
<header class="top"><a class="brand" href="/"><img src="/icon.svg" alt="" width="28" height="28">net-merge</a>
<nav aria-label="Project"><a href="/">Home</a><a href="https://github.com/net-merge/net-merge">GitHub</a></nav></header>
<main class="log">
<h1>What changed</h1>
<p><a class="button" href="${downloads}/download/net-merge-setup.exe">Download for Windows</a>
<a href="${downloads}">All downloads</a></p>
<p>Updating? On Windows run the new installer over the old one. On macOS and Linux run the
<a href="/#install">install command</a> again. Linux packages also update with the rest of your system.</p>
${body}
</main>
</body>
</html>`;
}

export async function changelog(): Promise<Response> {
  const list = await currentReleases();
  const body = list ||
    `<p>The list could not be loaded. <a href="https://github.com/net-merge/net-merge/blob/main/CHANGELOG.md">Read it on GitHub</a>.</p>`;
  return new Response(page(body), {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": list ? "public, max-age=600" : "no-store",
      // No scripts at all, whatever the file says.
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; font-src 'self'",
    },
  });
}
