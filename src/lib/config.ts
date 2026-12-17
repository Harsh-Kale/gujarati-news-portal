function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;
  return 'http://localhost:3000';
}

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'સમાચાર સેતુ',
  nameEn: process.env.NEXT_PUBLIC_SITE_NAME_EN ?? 'Samachar Setu',
  tagline: 'ગુજરાતના તાજા સમાચાર',
  description:
    'ગુજરાત, દેશ, વ્યાપાર, રમતગમત અને મનોરંજનના તાજા ગુજરાતી સમાચાર. Latest Gujarati news from Ahmedabad, Surat, Vadodara, Rajkot and across Gujarat.',
  url: resolveSiteUrl().replace(/\/$/, ''),
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'ads@example.com',
  locale: 'gu_IN',
};

export const REVALIDATE_SECONDS = Number(process.env.REVALIDATE_SECONDS ?? 300);
