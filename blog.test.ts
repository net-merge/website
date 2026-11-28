import { expect, test } from "bun:test";
import { parsePost, posts } from "./blog";

test("front matter is required", () => {
  const p = parsePost("x", '---\ntitle: "A: b"\ndescription: d\ndate: 2026-11-28\n---\n# Hi\n');
  expect(p).toMatchObject({ slug: "x", title: "A: b", date: "2026-11-28" });
  expect(p.html).toContain("<h1>Hi</h1>");
  expect(() => parsePost("x", "# no front matter\n")).toThrow("blog/x.md");
});

test("every link to /blog/<slug> points at an article", () => {
  const slugs = new Set(posts.map((p) => p.slug));
  for (const p of posts) {
    for (const [, slug] of p.html.matchAll(/href="\/blog\/([^"#]+)"/g)) expect(slugs.has(slug ?? ""), `${p.slug} links to ${slug}`).toBe(true);
  }
});
