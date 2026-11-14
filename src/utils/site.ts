export const siteUrl = (
  process.env.SITE_URL?.trim() || "http://localhost:3000"
).replace(/\/+$/, "");
