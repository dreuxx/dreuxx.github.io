import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Preload the one font file the page uses, so text is laid out once in the right font
// instead of shifting when it swaps in.
const preloadFont = () => ({
  name: "preload-font",
  transformIndexHtml: {
    order: "post",
    handler(html, ctx) {
      const font = Object.keys(ctx.bundle ?? {}).find((f) =>
        /instrument-sans-latin-standard-normal-.*\.woff2$/.test(f),
      );
      return font
        ? [
            {
              tag: "link",
              injectTo: "head",
              attrs: { rel: "preload", href: `/${font}`, as: "font", type: "font/woff2", crossorigin: "" },
            },
          ]
        : html;
    },
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), preloadFont()],
  base: "/",
});
