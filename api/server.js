const fs = require("fs");
const path = require("path");
const https = require("https");
require("dotenv").config();

const app = require("./src/app");

const PORT = process.env.PORT || 5000;
const KEY_PATH = path.join(__dirname, "certs", "server.key");
const CERT_PATH = path.join(__dirname, "certs", "server.cert");

if (!fs.existsSync(KEY_PATH) || !fs.existsSync(CERT_PATH)) {
  console.error(
    "HTTPS certs not found in /certs. Generate them first — see README for the openssl command."
  );
  process.exit(1);
}

if (!process.env.JWT_SECRET || process.env.JWT_SECRET === "replace-with-a-long-random-secret") {
  console.error(
    "JWT_SECRET is missing or still set to the .env.example placeholder. Set a real, unique secret in .env before starting the server."
  );
  process.exit(1);
}

const httpsOptions = {
  key: fs.readFileSync(KEY_PATH),
  cert: fs.readFileSync(CERT_PATH),
};

https.createServer(httpsOptions, app).listen(PORT, () => {
  console.log(`HustleHub+ API running on https://localhost:${PORT}`);
});
