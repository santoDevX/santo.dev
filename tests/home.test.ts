import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const heroPath = fileURLToPath(
  new URL("../src/components/home/Hero.astro", import.meta.url),
);
const projectsPath = fileURLToPath(
  new URL("../src/components/home/Projects.astro", import.meta.url),
);
const layoutPath = fileURLToPath(
  new URL("../src/layouts/SiteLayout.astro", import.meta.url),
);

describe("home page scaffold", () => {
  it("renders the portfolio content and loads the global Tailwind stylesheet", () => {
    const hero = readFileSync(heroPath, "utf8");
    const projects = readFileSync(projectsPath, "utf8");
    const layout = readFileSync(layoutPath, "utf8");
    expect(hero).toContain(
      "Seja encontrado. Transforme visibilidade em novos clientes.",
    );
    expect(projects).toContain('id="projetos"');
    expect(layout).toContain("../styles/global.css");
  });

  it("reads the structured data phone from the site contacts", () => {
    const layout = readFileSync(layoutPath, "utf8");
    expect(layout).toMatch(/telephone: `\+\$\{SITE\.phone\}`/);
  });
});
