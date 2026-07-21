const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

async function main() {
  const input = path.join("public", "images", "logo-de-blije-knip.png");
  const backup = path.join("public", "images", "logo-de-blije-knip-original.png");
  if (!fs.existsSync(backup)) {
    fs.copyFileSync(input, backup);
  }

  const { data, info } = await sharp(backup)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const c0 = [data[0], data[1], data[2]];
  console.log("corner RGB", c0, "size", width, "x", height);

  for (let i = 0; i < data.length; i += channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const avg = (r + g + b) / 3;
    const sat = max - min;
    const dist = Math.hypot(r - c0[0], g - c0[1], b - c0[2]);

    if ((avg > 220 && sat < 40) || (dist < 28 && avg > 200) || (avg > 235 && sat < 50)) {
      data[i + 3] = 0;
    }
  }

  await sharp(data, { raw: { width, height, channels } }).png().toFile(input);
  console.log("Wrote transparent PNG ->", input);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
