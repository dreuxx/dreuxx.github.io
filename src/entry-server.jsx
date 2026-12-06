import { renderToString } from "react-dom/server";
import App from "./App.jsx";

// Used only at build time by scripts/prerender.mjs, so the page's HTML already holds all the content.
export const render = () => renderToString(<App />);
