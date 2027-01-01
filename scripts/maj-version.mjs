// Kaizo Atlas — Version 2.2.1
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const fichier = path.join(racine, "index.html");

let tag = process.argv[2] || "";
if (!/^[A-Za-z0-9._-]+$/.test(tag)) {
  tag = process.env.GITHUB_SHA ? process.env.GITHUB_SHA.slice(0, 8) : "";
}
if (!tag) {
  try {
    tag = execSync("git rev-parse --short=8 HEAD", { cwd: racine }).toString().trim();
  } catch {
    tag = "dev";
  }
}

const html = readFileSync(fichier, "utf8");

const section = html.slice(html.indexOf('<section id="versions"'));
const morceaux = section.slice(0, section.indexOf("</section>"));
const versions = [...morceaux.matchAll(/<h3>Version\s+([0-9.]+)<\/h3>/g)].map((m) => m[1]);
const comparer = (a, b) => {
  const x = a.split(".").map(Number);
  const y = b.split(".").map(Number);
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const d = (x[i] || 0) - (y[i] || 0);
    if (d) return d;
  }
  return 0;
};
const version = versions.sort(comparer).at(-1) || tag;

const maj = html
  .replace(/\bstyle\.css(?:\?v=[^"' \t>]*)?/g, `style.css?v=${tag}`)
  .replace(/\bapp\.js(?:\?v=[^"' \t>]*)?/g, `app.js?v=${tag}`);

if (maj !== html) writeFileSync(fichier, maj);
console.log(version);
