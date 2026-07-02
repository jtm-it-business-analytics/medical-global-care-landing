const os = require("os");
const qrcode = require("qrcode-terminal");

function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const net of interfaces[name]) {
      if (net.family === "IPv4" && !net.internal) {
        return net.address;
      }
    }
  }
  return "localhost";
}

const ip = getLocalIP();
const url = `http://${ip}:3000`;

console.log(`\n  Apunta el teléfono al QR para abrir: ${url}\n`);
qrcode.generate(url, { small: true });
