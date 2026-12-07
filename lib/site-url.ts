/**
 * Absolute origin used for canonical URLs, Open Graph images and structured data.
 * Set NEXT_PUBLIC_SITE_URL (e.g. https://faseehahmad.dev) in production. On
 * Vercel, the project's production domain is used when it is not set.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProduction) return `https://${vercelProduction}`;

  return "http://localhost:3000";
}
