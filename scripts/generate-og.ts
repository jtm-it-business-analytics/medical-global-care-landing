import puppeteer from "puppeteer";
import path from "path";
import fs from "fs";

const HTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      width: 1200px;
      height: 630px;
      background: #0D0D0D;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-family: Georgia, serif;
      overflow: hidden;
      position: relative;
    }
    .ring {
      position: absolute;
      border-radius: 50%;
      border: 2px solid rgba(212, 175, 106, 0.08);
    }
    .ring-1 { width: 500px; height: 500px; top: 65px; left: 350px; }
    .ring-2 { width: 300px; height: 300px; top: 165px; left: 450px; }
    .logo {
      position: relative;
      z-index: 10;
      width: 120px;
      height: 120px;
      margin-bottom: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .logo img { width: 100%; height: 100%; object-fit: contain; }
    .title {
      position: relative;
      z-index: 10;
      color: #F5EFE6;
      font-size: 42px;
      text-align: center;
      letter-spacing: -0.5px;
      margin-bottom: 12px;
    }
    .gold { color: #D4AF6A; }
    .subtitle {
      position: relative;
      z-index: 10;
      color: rgba(245, 239, 230, 0.5);
      font-family: Arial, sans-serif;
      font-size: 16px;
      letter-spacing: 4px;
      text-transform: uppercase;
      margin-top: 8px;
    }
    .divider {
      position: relative;
      z-index: 10;
      width: 80px;
      height: 1px;
      background: linear-gradient(90deg, transparent, #D4AF6A, transparent);
      margin: 20px auto;
    }
    .tagline {
      position: relative;
      z-index: 10;
      color: rgba(212, 175, 106, 0.7);
      font-family: Arial, sans-serif;
      font-size: 13px;
      letter-spacing: 3px;
      text-transform: uppercase;
    }
  </style>
</head>
<body>
  <div class="ring ring-1"></div>
  <div class="ring ring-2"></div>
  <div class="logo">
    <img src="LOGO_SRC" alt="Medical Global Care" />
  </div>
  <h1 class="title">Medical Global <span class="gold">Care</span></h1>
  <div class="divider"></div>
  <p class="subtitle">Dra. Nieto — Dermatología</p>
  <p class="tagline">Surco, Lima · Perú</p>
</body>
</html>
`;

async function generateOG() {
  const publicDir = path.join(process.cwd(), "public");
  const logoPath = path.join(publicDir, "Logo_Medical_Global_Care.png");

  let logoBase64 = "";
  if (fs.existsSync(logoPath)) {
    const logoBuffer = fs.readFileSync(logoPath);
    logoBase64 = `data:image/png;base64,${logoBuffer.toString("base64")}`;
  }

  const html = HTML.replace("LOGO_SRC", logoBase64 || "");

  const browser = await puppeteer.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630 });
  await page.setContent(html, { waitUntil: "load" });

  const outputPath = path.join(publicDir, "og-image.jpg");
  await page.screenshot({
    path: outputPath,
    type: "jpeg",
    quality: 95,
  });

  await browser.close();
  console.log(`OG image generated: ${outputPath}`);
}

generateOG().catch(console.error);
