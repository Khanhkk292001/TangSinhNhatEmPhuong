import { existsSync, readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const envPath = join(root, ".env.local");

function parseEnv(text) {
  const result = {};
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#") || !line.includes("=")) continue;
    const index = line.indexOf("=");
    const key = line.slice(0, index).trim();
    const value = line.slice(index + 1).trim().replace(/^["']|["']$/g, "");
    result[key] = value;
  }
  return result;
}

if (!existsSync(envPath)) process.exit(0);

const env = parseEnv(readFileSync(envPath, "utf8"));
const serviceId = env.VITE_EMAILJS_SERVICE_ID || "";
const templateId = env.VITE_EMAILJS_TEMPLATE_ID || "";
const publicKey = env.VITE_EMAILJS_PUBLIC_KEY || "";
const toEmail = env.VITE_EMAILJS_TO_EMAIL || "";
const placeholder = (value) => !value || value.startsWith("your_");

if (placeholder(serviceId) && placeholder(templateId) && placeholder(publicKey)) {
  process.exit(0);
}

writeFileSync(
  join(root, "emailjs-config.js"),
  `/* Generated from .env.local — public EmailJS IDs only, never put a private key here. */\n\nwindow.EMAILJS_CONFIG = {\n  serviceId: ${JSON.stringify(serviceId)},\n  templateId: ${JSON.stringify(templateId)},\n  publicKey: ${JSON.stringify(publicKey)},\n  toEmail: ${JSON.stringify(toEmail)},\n};\n`
);
