import { writeFileSync } from "fs";

const serviceId = process.env.VITE_EMAILJS_SERVICE_ID || "";
const templateId = process.env.VITE_EMAILJS_TEMPLATE_ID || "";
const publicKey = process.env.VITE_EMAILJS_PUBLIC_KEY || "";

const toEmail = process.env.VITE_EMAILJS_TO_EMAIL || "";

writeFileSync(
  "emailjs-config.js",
  `/* Generated in CI — public EmailJS IDs only. */\n\nwindow.EMAILJS_CONFIG = {\n  serviceId: ${JSON.stringify(serviceId)},\n  templateId: ${JSON.stringify(templateId)},\n  publicKey: ${JSON.stringify(publicKey)},\n  toEmail: ${JSON.stringify(toEmail)},\n};\n`
);
