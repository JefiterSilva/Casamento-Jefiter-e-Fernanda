import { wedding } from "@/content/wedding";

export const siteName = `${wedding.couple.partnerA} e ${wedding.couple.partnerB}`;

export const siteDescription = `Convite de casamento de ${wedding.couple.partnerA} e ${wedding.couple.partnerB}. ${wedding.couple.dateLabel}.`;

export function getSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return "http://localhost:3000";
}
