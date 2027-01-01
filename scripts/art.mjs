import sharp from "sharp";
import { mkdirSync } from "node:fs";
mkdirSync("public/images", { recursive: true });
for (const [name, sizes] of [
  ["crossing", [1200, 2172]],
  ["letter", [900]],
]) {
  for (const width of sizes)
    await sharp("deliverables/artwork/" + name + ".png")
      .resize(width)
      .webp({ quality: 88 })
      .toFile("public/images/" + name + "-" + width + ".webp");
}
// Only the central span is visible on phones. Omit the offscreen hills.
for (const width of [760, 1144]) {
  await sharp("deliverables/artwork/crossing.png")
    .extract({ left: 514, top: 0, width: 1144, height: 724 })
    .resize(width)
    .webp({ quality: 82 })
    .toFile("public/images/valley-" + width + ".webp");
}
const logo = await sharp("public/brand/primary.svg", { density: 400 }).resize(450).png().toBuffer();
const art = await sharp("deliverables/artwork/crossing.png").resize(1200).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#f8f2e6" } })
  .composite([
    { input: logo, top: 66, left: 375 },
    { input: art, top: 230, left: 0 },
  ])
  .png()
  .toFile("public/images/social.png");
