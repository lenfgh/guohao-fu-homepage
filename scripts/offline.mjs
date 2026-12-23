import { readFile, writeFile, readdir } from "node:fs/promises";
import { resolve, dirname, extname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const site = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const root = resolve(site, "dist");
const destination = resolve(process.argv[2] || "guohao-fu-academic-light.html");
const prefix = "/guohao-fu-homepage/";
const formats = { ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml",
  ".woff2": "font/woff2", ".pdf": "application/pdf", ".ico": "image/x-icon" };
const asDataUrl = async path => {
  const type = formats[extname(path)];
  if (!type) throw new Error("Unknown asset: " + path);
  return "data:" + type + ";base64," + (await readFile(resolve(root, path))).toString("base64");
};
let page = await readFile(resolve(root, "index.html"), "utf8");
const stylesheet = page.match(/<link rel="stylesheet" crossorigin href="([^"]+)">/);
const module = page.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/);
if (!module || !stylesheet) throw new Error("Missing client bundle");
let css = await readFile(resolve(root,"assets",basename(stylesheet[1])), "utf8");
let js = await readFile(resolve(root,"assets",basename(module[1])), "utf8");
function bindAsset(file, variable) {
  const literal = ['"', "'", String.fromCharCode(96)].map(q => q + file + q).find(text => js.includes(text));
  if (!literal) throw new Error("Missing asset in the JavaScript bundle: " + file);
  js = js.replaceAll(literal, variable);
}
const licenses = await Promise.all((await readdir(resolve(root,"fonts"))).filter(p=>p.endsWith(".txt"))
  .map(name=>readFile(resolve(root, "fonts", name),"utf8")));
for (const match of css.matchAll(/url\(([^)]+)\)/g)) {
  const path = match[1].replace(/["']/g, "");
  if (!path.startsWith(prefix)) throw new Error("Unexpected path " + path);
  css = css.replace(match[0], "url(" + await asDataUrl(path.slice(prefix.length)) + ")");
}
page = page.replace(module[0], "").replace(stylesheet[0], () =>
  "<style>/*\n" + licenses.join("\n") + "\n*/\n" + css + "</style>");
page = page.replaceAll(/<link rel="preload" as="image"[^>]*>/g, "");
page = page.replace(prefix + "favicon.ico", await asDataUrl("favicon.ico"));
const files = ["guohao-waterfall.jpg","bit-emblem.png",
  ...(await readdir(resolve(root,"papers"))).map(p=>"papers/"+p)];
// Each high-resolution figure is embedded once. Hydration reuses exactly the
// image URL that the static HTML already displayed, even on a file:// origin.
for (const [i,file] of files.entries()) {
  if (!page.includes('src="' + file + '"')) {
    throw new Error("Missing figure in HTML: " + file);
  }
  const id = "img" + i;
  const src = await asDataUrl(file);
  page = page.replaceAll('src="' + file + '"', () => 'data-preview-key="' + id + '" src="' + src + '"');
  bindAsset(file, "__figures." + id);
}
// A blob lets the offline version open the same PDF in a regular viewer.
const pdf = await asDataUrl("guohao-fu-cv.pdf");
page = page.replace('href="guohao-fu-cv.pdf"', () => 'href="' + pdf + '"');
bindAsset("guohao-fu-cv.pdf", "__cvUrl");
const setup = `
const __figures = {};
for (const el of document.querySelectorAll("[data-preview-key]")) {
  __figures[el.dataset.previewKey] = el.getAttribute("src");
  el.removeAttribute("data-preview-key");
}
const __cv = document.querySelector('a[href^="data:application/pdf"]');
const __cvData = __cv.getAttribute("href");
const __cvUrl = URL.createObjectURL
  ? URL.createObjectURL(new Blob([Uint8Array.from(atob(__cvData.split(",")[1]), c => c.charCodeAt(0))], {type:"application/pdf"}))
  : __cvData;
__cv.setAttribute("href", __cvUrl);
`;
page=page.replace("</body>",()=>'<script type="module">'+setup+'\n'+js.replaceAll("</script","<\\/script")+'</script></body>');
await writeFile(destination, page);
console.log("Standalone preview:",destination, Buffer.byteLength(page));
