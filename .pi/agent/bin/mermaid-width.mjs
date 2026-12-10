// Renders Mermaid from stdin with Pi's own renderer and fails if it is wider than the limit.
// Usage: node mermaid-width.mjs [maxColumns=76] < diagram.mmd
import { render } from "/usr/local/share/npm-global/lib/node_modules/@earendil-works/pi-coding-agent/node_modules/lovely-mermaid/dist/index.js";
import { readFileSync } from "node:fs";

const MAX = Number(process.argv[2] ?? 76);
const art = render(readFileSync(0, "utf8"));
if (!art) {
    console.log("not rendered");
    process.exit(2);
}
console.log(art.plain.join("\n"));
console.log(`width ${art.width}/${MAX}, warnings: ${art.warnings.join("; ") || "none"}`);
process.exit(art.width > MAX || art.warnings.length ? 1 : 0);
