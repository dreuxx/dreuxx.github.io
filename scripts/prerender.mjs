// Writes the rendered page into dist/index.html after `vite build`, so the content is there
// without JavaScript (readers, link scrapers) and React only hydrates it.
import { readFileSync, writeFileSync, rmSync } from "node:fs";

const ssr = new URL("../dist-ssr/", import.meta.url);
const { render } = await import(new URL("entry-server.js", ssr).href);
const file = new URL("../dist/index.html", import.meta.url);
const html = readFileSync(file, "utf8");
const slot = '<div id="root"></div>';
if (!html.includes(slot)) throw new Error(`prerender: ${slot} not found in dist/index.html`);
writeFileSync(file, html.replace(slot, `<div id="root">${render()}</div>`));
rmSync(ssr, { recursive: true, force: true });
console.log("prerender: wrote dist/index.html");
