import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { THEME_STORAGE_KEY } from "../src/data/site";

const initPath = fileURLToPath(
  new URL("../src/components/ui/ThemeInit.astro", import.meta.url),
);

function createRoot(isDark: boolean) {
  const classes = new Set(isDark ? ["t-dark"] : []);
  return {
    classes,
    classList: {
      contains: (name: string) => classes.has(name),
      toggle: (name: string, force: boolean) =>
        force ? classes.add(name) : classes.delete(name),
    },
  };
}

function createButton() {
  const attributes: Record<string, string> = {};
  let onClick = () => {};
  return {
    attributes,
    setAttribute: (name: string, value: string) => {
      attributes[name] = value;
    },
    addEventListener: (_event: string, listener: () => void) => {
      onClick = listener;
    },
    click: () => onClick(),
  };
}

const blockedStorage = {
  getItem: () => {
    throw new Error("blocked");
  },
  setItem: () => {
    throw new Error("blocked");
  },
};

afterEach(() => {
  vi.unstubAllGlobals();
});

it("uses the santoDevX-theme storage key", () => {
  expect(THEME_STORAGE_KEY).toBe("santoDevX-theme");
});

describe("single theme for the whole site", () => {
  const read = (path: string) =>
    readFileSync(
      fileURLToPath(new URL(`../src/${path}`, import.meta.url)),
      "utf8",
    );

  it("applies the theme from the shared layout", () => {
    expect(read("layouts/SiteLayout.astro")).toContain("<ThemeInit />");
  });

  it.each(["styles/marketing-pages.css", "styles/styleguide.css"])(
    "%s has no hardcoded colors",
    (path) => {
      expect(read(path)).not.toMatch(/#[0-9a-f]{3,8}\b|\bwhite\b(?!-)|--mp-/i);
    },
  );
});

describe("initial theme", () => {
  function runInit(prefersDark: boolean, storage: object) {
    const script = readFileSync(initPath, "utf8").match(
      /<script[^>]*>([\s\S]*?)<\/script>/,
    )?.[1];
    const root = createRoot(false);
    new Function(
      "storageKey",
      "document",
      "localStorage",
      "matchMedia",
      script ?? "",
    )(THEME_STORAGE_KEY, { documentElement: root }, storage, () => ({
      matches: prefersDark,
    }));
    return root;
  }

  const stored = (value: string | null) => ({
    getItem: (key: string) => (key === THEME_STORAGE_KEY ? value : null),
    setItem: vi.fn(),
  });

  it("does not store the system theme", () => {
    const storage = stored(null);
    runInit(true, storage);
    expect(storage.setItem).not.toHaveBeenCalled();
  });

  it.each([
    ["system dark, nothing stored", true, stored(null), "dark"],
    ["system light, nothing stored", false, stored(null), "light"],
    ["stored light over system dark", true, stored("light"), "light"],
    ["stored dark over system light", false, stored("dark"), "dark"],
    ["system when the stored value is invalid", true, stored("blue"), "dark"],
    ["system when the storage is blocked", true, blockedStorage, "dark"],
  ])("applies %s", (_name, prefersDark, storage, expected) => {
    const root = runInit(prefersDark, storage);
    expect(root.classes.has("t-dark")).toBe(expected === "dark");
  });
});

describe("theme toggle", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  async function loadToggle(storage: object) {
    const root = createRoot(true);
    const button = createButton();
    vi.stubGlobal("document", {
      documentElement: root,
      querySelectorAll: () => [button],
    });
    vi.stubGlobal("localStorage", storage);
    await import("../src/scripts/theme");
    return { root, button };
  }

  it("syncs the buttons on load without writing to the storage", async () => {
    const setItem = vi.fn();
    const { button } = await loadToggle({ setItem });
    expect(button.attributes["aria-label"]).toBe("Trocar para o tema claro");
    expect(button.attributes["aria-pressed"]).toBe("true");
    expect(setItem).not.toHaveBeenCalled();
  });

  it("switches the theme and stores the choice on click", async () => {
    const setItem = vi.fn();
    const { root, button } = await loadToggle({ setItem });
    button.click();
    expect(root.classes.has("t-dark")).toBe(false);
    expect(button.attributes["aria-label"]).toBe("Trocar para o tema escuro");
    expect(setItem).toHaveBeenCalledExactlyOnceWith(THEME_STORAGE_KEY, "light");
  });

  it("still switches the theme when the storage is blocked", async () => {
    const { root, button } = await loadToggle(blockedStorage);
    button.click();
    expect(root.classes.has("t-dark")).toBe(false);
  });
});
