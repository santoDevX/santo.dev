import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const pagePath = fileURLToPath(new URL("../src/pages/index.astro", import.meta.url));
const layoutPath = fileURLToPath(new URL("../src/layouts/SiteLayout.astro", import.meta.url));

describe("home page scaffold", () => {
  it("renders the portfolio content and loads the global Tailwind stylesheet", () => {
    const page = readFileSync(pagePath, "utf8");
    const layout = readFileSync(layoutPath, "utf8");
    expect(page).toContain("Seja encontrado. Transforme visibilidade em novos clientes.");
    expect(page).toContain('id="projetos"');
    expect(layout).toContain('../styles/global.css');
  });
});
