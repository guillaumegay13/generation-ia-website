// Print /media-kit to public/media-kit-generation-ia.pdf with headless Chrome.
// Start the site first (`npm run build && npm start`, or `npm run dev`), then:
//   npm run mediakit [-- http://localhost:3000]
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const base = process.argv[2] ?? "http://localhost:3000";
const out = fileURLToPath(new URL("../public/media-kit-generation-ia.pdf", import.meta.url));
const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

execFileSync(chrome, [
  "--headless",
  "--disable-gpu",
  "--no-pdf-header-footer",
  "--virtual-time-budget=5000",
  `--print-to-pdf=${out}`,
  `${base}/media-kit`,
], { stdio: "inherit" });
console.log(`Media kit: ${out}`);
