import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const html = await readFile(resolve(root, "dist/index.html"), "utf8");
const template = await readFile(resolve(root, "scripts/worker-runtime.template.js"), "utf8");
const output = resolve(root, "dist/server/index.js");
const marker = "/*__INDEX_HTML__*/";

if (!template.includes(marker)) {
  throw new Error("Worker template is missing its HTML marker.");
}

const worker = template.replace(marker, JSON.stringify(html));
await mkdir(dirname(output), { recursive: true });
await writeFile(output, worker, "utf8");
console.log(`Built ${output}`);
