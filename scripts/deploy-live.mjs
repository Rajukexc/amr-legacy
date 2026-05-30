import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "basic-ftp";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = resolve(rootDir, "dist");
const envFile = resolve(rootDir, ".env.deploy");

function loadDeployEnv() {
  if (!existsSync(envFile)) {
    throw new Error(
      "Missing .env.deploy. Copy .env.deploy.example to .env.deploy and add FTP credentials."
    );
  }

  const values = {};
  for (const line of readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const separator = trimmed.indexOf("=");
    if (separator === -1) continue;
    values[trimmed.slice(0, separator).trim()] = trimmed.slice(separator + 1).trim();
  }

  return values;
}

const env = loadDeployEnv();
const required = ["FTP_HOST", "FTP_USER", "FTP_PASS", "FTP_REMOTE_DIR"];
for (const key of required) {
  if (!env[key]) {
    throw new Error(`Missing ${key} in .env.deploy`);
  }
}

const client = new Client(120_000);
client.ftp.verbose = true;

try {
  await client.access({
    host: env.FTP_HOST,
    user: env.FTP_USER,
    password: env.FTP_PASS,
    secure: env.FTP_SECURE === "true",
  });

  console.log(`Uploading ${distDir} -> ${env.FTP_REMOTE_DIR}`);
  await client.ensureDir(env.FTP_REMOTE_DIR);
  await client.uploadFromDir(distDir, env.FTP_REMOTE_DIR);
  console.log("Upload complete.");
} finally {
  client.close();
}
