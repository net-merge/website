// /changelog: net-merge's CHANGELOG.md from GitHub, rendered here, with the download on top.
import { htmlHeaders, page } from "./layout";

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

const meta = {
  title: "What changed in net-merge: changelog and download",
  description: "Every net-merge release, what changed in it, and where to get the newest one.",
  path: "/changelog",
};

export async function changelog(): Promise<Response> {
  const list = await currentReleases();
  const body = list ||
    `<p>The list could not be loaded. <a href="https://github.com/net-merge/net-merge/blob/main/CHANGELOG.md">Read it on GitHub</a>.</p>`;
  return new Response(
    page(meta, `<h1>What changed</h1>
<p><a class="button" href="${downloads}/download/net-merge-setup.exe">Download for Windows</a>
<a href="${downloads}">All downloads</a></p>
<p>Updating? On Windows run the new installer over the old one. On macOS and Linux run the
<a href="/#install">install command</a> again. Linux packages also update with the rest of your system.</p>
${body}`),
    { headers: { ...htmlHeaders, "Cache-Control": list ? "public, max-age=600" : "no-store" } },
  );
}
