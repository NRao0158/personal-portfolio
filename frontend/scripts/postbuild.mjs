import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { loadEnv } from "vite";
import { deploymentSettings, escapeMarkup, metadataTags } from "./metadata.mjs";
import { render } from "../dist-ssr/entry-server.js";

const env = { ...loadEnv("production", process.cwd(), ""), ...process.env };
const { site, base } = deploymentSettings({ ...env, VITE_SITE_URL: env.VITE_SITE_URL || "https://personal-portfolio-indol-kappa-81.vercel.app" });
const dest = join(process.cwd(), "dist");
const htmlFile = join(dest, "index.html");
const template = await readFile(htmlFile, "utf8");
const markup = render();
if (!template.includes('<div id="root"></div>')) throw new Error("Missing prerender root");
if (!markup.includes("UMD Perception") || !markup.includes("128-rule JSON") || !markup.includes("InterceptIQ") || !markup.includes("SpaceBoard")) throw new Error("Prerender omitted portfolio content");
const html = template.replace('<div id="root"></div>', () => '<div id="root">' + markup + '</div>').replace("</head>", () => metadataTags(site, base, "") + "\n</head>");
await writeFile(htmlFile, html);

// Preserve former public project URLs without retaining obsolete projects or SPA shells.
const redirects = { sentinel: "sentinel", interceptiq: "interceptiq", focusmate: "projects", terpcop: "terpcop", spaceboard: "spaceboard" };
for (const [slug, hash] of Object.entries(redirects)) {
  const path = join(dest, "projects", slug);
  const href = escapeMarkup(base + "#" + hash);
  await mkdir(path, { recursive: true });
  await writeFile(join(path, "index.html"), '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=' + href + '"><title>Nihal Rao — Featured systems</title></head><body><p><a href="' + href + '">Continue to Nihal Rao’s portfolio.</a></p></body></html>');
}
await writeFile(join(dest, "robots.txt"), "User-agent: *\nAllow: /\nSitemap: " + site + base + "sitemap.xml\n");
await writeFile(join(dest, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + escapeMarkup(site + base) + '</loc></url></urlset>\n');
console.log("Prerendered HTML and generated canonical, OpenGraph and sitemap metadata for " + site + base);
