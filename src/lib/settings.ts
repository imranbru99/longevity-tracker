import { prisma } from "@/lib/db";

export async function getSetting(key: string, fallback = "") {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function scoreEnabled() {
  return (await getSetting("scoreEnabled", "true")) === "true";
}

export async function publicBrand() {
  const [companyName, supportEmail, deskName] = await Promise.all([
    getSetting("companyName", "Yearmark"),
    getSetting("supportEmail", "hello@yearmark.test"),
    getSetting("deskName", "Frome desk"),
  ]);
  return { companyName, supportEmail, deskName };
}
