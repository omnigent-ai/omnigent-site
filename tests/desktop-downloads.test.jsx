import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import CtaButtons from "../components/CtaButtons";
import DesktopDownloadButtons from "../components/DesktopDownloadButtons";
import { buildLlmsFiles } from "../scripts/generate-llms-files.mjs";
import { productionSiteUrl } from "../lib/site";

const downloads = [
  "/download/mac",
  "/download/mac-x64",
  "/download/windows",
  "/download/linux-deb",
  "/download/linux-appimage",
];

test("desktop download buttons offer every platform", () => {
  const html = renderToStaticMarkup(<DesktopDownloadButtons />);
  for (const href of downloads) expect(html).toContain(`href="${href}"`);
  expect(html).toContain("Windows");
  expect(html).toContain("Linux");
});

test("homepage call to action names the desktop app, not one platform", () => {
  const html = renderToStaticMarkup(<CtaButtons />);
  expect(html).toContain("Desktop App");
  expect(html).not.toContain("macOS App");
});

test("install and desktop pages list every platform in llms-full.txt", async () => {
  const { llmsFullTxt } = await buildLlmsFiles();
  const sections = llmsFullTxt.split("\n---\n");
  for (const route of ["/quickstart/install", "/docs/interact/desktop"]) {
    const entry = sections.find((section) =>
      section.includes(`## ${productionSiteUrl}${route}\n`),
    );
    expect(entry).toBeDefined();
    for (const href of downloads)
      expect(entry).toContain(`${productionSiteUrl}${href})`);
  }
});
