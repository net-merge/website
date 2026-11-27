import { expect, test } from "bun:test";
import { renderReleases } from "./changelog";

test("only released versions, and no raw HTML", () => {
  const html = renderReleases(
    "# Changelog\n\nIntro.\n\n## [Unreleased]\n\n- secret plan\n\n## [1.2.0] - 2026-01-02\n\n- **fixed** <script>x()</script>\n",
  );
  expect(html).toContain("<h2>1.2.0 (2026-01-02)</h2>");
  expect(html).toContain("<strong>fixed</strong>");
  expect(html).not.toContain("secret plan");
  expect(html).not.toContain("Intro");
  expect(html).not.toContain("<script>");
});
