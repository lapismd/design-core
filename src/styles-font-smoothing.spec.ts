import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);

describe("global stylesheet font smoothing (DC-CSS-009)", () => {
  it("sets grayscale smoothing on the document root", async () => {
    const css = await readFile(path.join(repoRoot, "src/styles.css"), "utf8");
    const html = css.match(/\n\s*html\s*\{([^}]*)\}/)?.[1] ?? "";
    expect(html).toContain("-webkit-font-smoothing: antialiased;");
    expect(html).toContain("-moz-osx-font-smoothing: grayscale;");
  });
});
