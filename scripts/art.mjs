import sharp from "sharp";
import { readFileSync, mkdirSync } from "node:fs";
mkdirSync("public/images", { recursive: true });
for (const width of [800, 1600]) {
  await sharp(".qa/assembly.png")
    .resize(width)
    .webp({ quality: 92, alphaQuality: 95 })
    .toFile("public/images/assembly" + (width === 800 ? "-sm" : "") + ".webp");
}
const logo = await sharp(readFileSync("public/brand/primary.svg"), { density: 288 })
  .resize(302)
  .png()
  .toBuffer();
const art = await sharp(".qa/assembly.png").resize(610).png().toBuffer();
const text = Buffer.from(
  '<svg width="640" height="400" xmlns="http://www.w3.org/2000/svg"><g font-family="Arial,sans-serif" font-size="88" font-weight="bold" letter-spacing="-5"><text x="0" y="95">Intelligence</text><text x="0" y="185">is only the</text><text x="0" y="275">beginning<tspan fill="#98d826">.</tspan></text></g></svg>',
);
await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#f8f9f5" } })
  .composite([
    { input: logo, top: 85, left: 66 },
    { input: text, left: 60, top: 204 },
    { input: art, top: 10, left: 562 },
  ])
  .png()
  .toFile("public/images/social.png");
