import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const pagePath = fileURLToPath(new URL("../src/pages/index.astro", import.meta.url));

describe("home page scaffold", () => {
  it("loads the global Tailwind stylesheet", () => {
    const page = readFileSync(pagePath, "utf8");
    expect(page).toContain('../styles/global.css');
  });
});
