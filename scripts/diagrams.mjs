import { mkdirSync, writeFileSync } from "node:fs";
import sharp from "sharp";
const ink = "#182e25",
  green = "#cdddac",
  paper = "#f8f6ef",
  line = "#c7ccc3";
const rect = (x, y, w, h, fill = paper, stroke = "none") =>
  '<rect x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  w +
  '" height="' +
  h +
  '" fill="' +
  fill +
  '" stroke="' +
  stroke +
  '"/>';
const text = (x, y, value, size = 22, weight = 400, color = ink) =>
  '<text x="' +
  x +
  '" y="' +
  y +
  '" fill="' +
  color +
  '" font-family="Arial, sans-serif" font-weight="' +
  weight +
  '" font-size="' +
  size +
  '">' +
  value +
  "</text>";
const path = (d, color = ink) =>
  '<path d="' + d + '" stroke="' + color + '" stroke-width="2" fill="none"/>';
const board = async (name, title, subtitle, body) => {
  const dir =
    "deliverables/" + (name === "layouts" ? "wireframes" : "documentation");
  mkdirSync(dir, { recursive: true });
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="900" viewBox="0 0 1440 900" role="img"><title>' +
    title +
    "</title>" +
    rect(0, 0, 1440, 900) +
    rect(0, 0, 1440, 9, green) +
    text(70, 70, "FORTYTUDE   /   CONSULTING", 17, 700) +
    text(70, 155, title, 65, 700) +
    text(72, 204, subtitle, 25) +
    path("M70 244H1370", line) +
    body +
    "</svg>";
  writeFileSync(dir + "/" + name + ".svg", svg);
  await sharp(Buffer.from(svg))
    .png()
    .toFile(dir + "/" + name + ".png");
};
let map =
  rect(530, 292, 380, 94, ink) +
  text(675, 350, "Home", 32, 700, paper) +
  path("M720 386V453M220 453H1210");
[
  [
    "Capabilities",
    "Service index",
    "Scope and examples",
    "Preselected inquiry",
  ],
  [
    "Agent Harnesses",
    "Nine connected steps",
    "Technical details",
    "Workflow examples",
  ],
  ["Approach", "Dispatch planner", "Client decisions", "Engineering outputs"],
  ["Contact", "Project inquiry", "Inline validation", "Local demo preview"],
].forEach(([name, ...items], i) => {
  const x = 70 + i * 330;
  map +=
    path("M" + (x + 150) + " 453v60") +
    rect(x, 513, 300, 246, i === 3 ? green : "#e5e9dd") +
    text(x + 20, 567, name, 28, 700);
  items.forEach((v, j) => (map += text(x + 20, 628 + 41 * j, v)));
});
await board(
  "information-architecture",
  "Site structure",
  "Five routes share a header and footer. Each service can open a tailored inquiry.",
  map +
    text(
      70,
      837,
      "The homepage includes the illustrated crossing, support simulation, service links and phase overview.",
      21,
    ),
);
let flows = "";
[
  [
    "Operations lead",
    "Late shipments",
    "Follow a parcel",
    "Play simulation",
    "Check approval",
    "Preview inquiry",
  ],
  [
    "Technical lead",
    "Permission risk",
    "Inspect the path",
    "Open details",
    "Review tests",
    "Discuss scope",
  ],
  [
    "Product owner",
    "Manual scheduling",
    "Browse services",
    "Select software",
    "Review phases",
    "Describe project",
  ],
].forEach(([name, need, ...steps], i) => {
  const y = 315 + 169 * i;
  flows += text(70, y + 30, name, 26, 700) + text(70, y + 70, need, 21);
  steps.forEach((v, j) => {
    const x = 353 + 258 * j;
    flows +=
      rect(x, y - 10, 236, 110, j === 3 ? green : "#e5e9dd") +
      text(x + 16, y + 22, "0" + (j + 1), 15, 700) +
      text(x + 16, y + 67, v, 22, 700);
    if (j < 3)
      flows += path("M" + (x + 236) + " " + (y + 45) + "h21m-8 -7l8 7 -8 7");
  });
});
await board(
  "journeys",
  "Three paths to an inquiry",
  "Planning hypotheses based on the brief. Each visitor starts with a different question.",
  flows +
    text(
      70,
      838,
      "The form previews details locally. A confirmed recipient and a delivery service are needed to receive leads.",
      21,
    ),
);
let wire =
  rect(70, 301, 870, 525, "white", line) +
  rect(990, 301, 380, 525, "white", line);
for (const [x, w] of [
  [70, 870],
  [990, 380],
]) {
  wire +=
    text(x, 284, w === 870 ? "DESKTOP" : "MOBILE", 16, 700) +
    text(x + 24, 340, "F  Fortytude", 20, 700) +
    text(x + w - 102, 340, w === 870 ? "Contact" : "Menu", 17, 700) +
    path("M" + x + " 361h" + w, line);
}
wire += text(332, 340, "Capabilities     Agent Harnesses     Approach", 17);
for (const [cx, y, w] of [
  [505, 430, 870],
  [1180, 426, 380],
]) {
  const small = w < 400;
  const center = (x, y, label, size = 18, weight = 400, color = ink) =>
    '<g text-anchor="middle">' +
    text(x, y, label, size, weight, color) +
    "</g>";
  wire +=
    center(cx, y, "Software that turns", small ? 29 : 42, 700) +
    center(
      cx,
      y + (small ? 35 : 49),
      "intelligence into action.",
      small ? 29 : 42,
      700,
    );
  wire += center(
    cx,
    y + 94,
    "Custom software and agent harnesses",
    small ? 17 : 22,
  );
  const bx = small ? cx : cx - 116;
  wire +=
    rect(bx - 96, y + 123, 192, 50, ink) +
    center(bx, y + 155, "Discuss your project", 17, 700, paper);
  wire += center(
    small ? cx : cx + 120,
    y + (small ? 209 : 155),
    "Explore agent harnesses",
    17,
    700,
  );
  const dy = small ? y + 290 : y + 245;
  const step = small ? 120 : 266;
  wire += path("M" + (cx - w / 2 + 10) + " " + dy + "h" + (w - 20), "#a63e20");
  for (let i = -1; i < 2; i++) {
    const x = cx + step * i;
    wire += center(
      x,
      dy - 24,
      ["Request", "Agent harness", "Reviewed reply"][i + 1],
      small ? 14 : 19,
      700,
    );
    wire +=
      '<circle cx="' +
      x +
      '" cy="' +
      dy +
      '" r="12" fill="#a63e20"/>' +
      center(x, dy + 6, "+", 19, 700, "white");
    if (i < 1)
      wire += path(
        "M" +
          x +
          " 808 Q" +
          (x + step / 2) +
          " " +
          (2 * dy - 766) +
          " " +
          (x + step) +
          " 808",
      );
  }
}
await board(
  "layouts",
  "Homepage wireframes",
  "A centered offer, a choice of two paths and an annotated panorama. The phone crop keeps all three stops.",
  wire,
);
