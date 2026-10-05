const fs = require("fs");
const sharp = require("sharp");
const pngToIco = require("png-to-ico").default;

(async () => {
  const src = "public/images/favicon-source.png";
  const meta = await sharp(src).metadata();
  console.log("input", meta.width, meta.height);

  const sizes = [16, 32, 48];
  const pngBuffers = [];
  for (const size of sizes) {
    const buf = await sharp(src)
      .resize(size, size, {
        fit: "contain",
        background: { r: 252, g: 250, b: 240, alpha: 1 },
      })
      .png()
      .toBuffer();
    pngBuffers.push(buf);
  }

  const ico = await pngToIco(pngBuffers);
  fs.writeFileSync("public/favicon.ico", ico);
  console.log("Wrote public/favicon.ico", ico.length, "bytes");

  await sharp(src)
    .resize(192, 192, {
      fit: "contain",
      background: { r: 252, g: 250, b: 240, alpha: 1 },
    })
    .png()
    .toFile("public/favicon-192.png");
  console.log("Wrote public/favicon-192.png");
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
