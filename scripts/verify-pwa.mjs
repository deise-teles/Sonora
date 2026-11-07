import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";

const distribution = new URL("../dist/", import.meta.url);
const requiredFiles = ["index.html", "manifest.webmanifest", "sw.js", "icon.svg", "icon-192.png", "icon-512.png"];

for (const path of requiredFiles) {
  await stat(new URL(path, distribution));
}

const manifest = JSON.parse(await readFile(new URL("manifest.webmanifest", distribution), "utf8"));
for (const size of [192, 512]) {
  const icon = manifest.icons.find((entry) => entry.src === `/icon-${size}.png`);
  assert.ok(icon, `manifest deve listar icon-${size}.png`);
  assert.equal(icon.sizes, `${size}x${size}`);
  assert.ok(icon.purpose.split(" ").includes("any"));
  if (size === 512) assert.ok(icon.purpose.split(" ").includes("maskable"));
  const bytes = await readFile(new URL(`icon-${size}.png`, distribution));
  assert.equal(bytes.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", "assinatura PNG válida");
  assert.equal(bytes.readUInt32BE(16), size, `largura do ícone ${size}`);
  assert.equal(bytes.readUInt32BE(20), size, `altura do ícone ${size}`);
}

const worker = await readFile(new URL("sw.js", distribution), "utf8");
assert.match(worker, /sonora-app-shell-v\d+/);
assert.match(worker, /icon-192\.png/);
assert.match(worker, /icon-512\.png/);

console.log("PWA verificada: shell, manifest, worker e ícones PNG 192×192/512×512.");
