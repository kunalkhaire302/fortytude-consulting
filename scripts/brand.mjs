import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from "node:fs";
import sharp from "sharp";
const f = '<path d="M8 2H40L34 12H2ZM2 16H31L25 26H13V38H2Z"/>';
const mark = '<path d="' + readFileSync("scripts/wordmark.path", "utf8").trim() + '"/>';
const logo = f + '<g transform="translate(47 0)">' + mark + "</g>";
for (const dir of ["public/brand", "deliverables/branding"]) mkdirSync(dir, { recursive: true });
for (const [name, w, body, fg = "#131512", bg = ""] of [
  ["symbol", 42, f],
  ["wordmark", 120, mark],
  ["primary", 167, logo],
  ["monochrome", 167, logo, "black"],
  ["on-light", 167, logo, "#131512", "#f7f8f4"],
  ["on-dark", 167, logo, "#f7f8f4", "#131512"],
  ["reverse", 167, logo, "white"],
  ["favicon", 42, '<g transform="translate(3 3) scale(.85)">' + f + "</g>", "#131512", "#c0fa50"],
]) {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
    w +
    ' 42" width="' +
    w +
    '" height="42" fill="' +
    fg +
    '">' +
    (bg ? '<rect width="100%" height="100%" fill="' + bg + '"/>' : "") +
    body +
    "</svg>";
  const path = "public/brand/" + name;
  writeFileSync(path + ".svg", svg);
  await sharp(Buffer.from(svg), { density: 1152 })
    .resize(w * 10)
    .png()
    .toFile(path + ".png");
  for (const ext of [".png", ".svg"]) copyFileSync(path + ext, "deliverables/branding/" + name + ext);
}
