const fs = require("fs");
const s = fs.readFileSync("src/tv.css", "utf8");
const lines = s.split(/\r?\n|\r/);
const blocks = [];
let depth = 0, start = -1, inBlock = false;
for (let i = 0; i < lines.length; i++) {
  const l = lines[i];
  if (/@media/.test(l) && !inBlock) {
    start = i;
    inBlock = true;
    depth = 0;
  }
  if (inBlock) {
    if (/{/.test(l)) depth++;
    if (/\}/.test(l)) depth--;
    if (depth === 0 && inBlock) {
      blocks.push(lines.slice(start, i + 1).join("\n"));
      inBlock = false;
    }
  }
}
const media1920 = blocks.filter(b => /1920px/.test(b));
const media1700 = blocks.filter(b => /1700px/.test(b));
const media3000 = blocks.filter(b => /3000px/.test(b));
const media64rem = blocks.filter(b => /64rem/.test(b));
const media960 = blocks.filter(b => /960px/.test(b));
console.log("src/tv.css media blocks:", blocks.length);
console.log("media 1920px :", media1920.length);
console.log("media 1700px :", media1700.length);
console.log("media 3000px :", media3000.length);
console.log("media 64rem  :", media64rem.length);
console.log("media 960px  :", media960.length);
console.log("");
console.log("First ~40 chars of each 1920px block:");
media1920.forEach(b => {
  const firstLine = b.trim().split(/\n/)[0];
  console.log("  ", firstLine.slice(0, 40));
});
