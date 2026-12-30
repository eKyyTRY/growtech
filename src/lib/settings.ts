import { cache } from "react";
import { query } from "@/lib/db";
import { SITE } from "@/lib/site";

export type SiteSettings = {
  email: string;
  whatsapp: string;
  instagram: string;
  tiktok: string;
  discord: string;
  github: string;
  consultationUrl: string;
};

export const DEFAULT_SETTINGS: SiteSettings = {
  email: SITE.email,
  whatsapp: SITE.whatsapp,
  instagram: SITE.instagram,
  tiktok: SITE.tiktok,
  discord: SITE.discord,
  github: SITE.github,
  consultationUrl: SITE.consultationUrl,
};

export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  try {
    const rows = await query<{
      email: string;
      whatsapp: string;
      instagram: string;
      tiktok: string;
      discord: string;
      github: string;
      consultation_url: string;
    }>(
      `select email, whatsapp, instagram, tiktok, discord, github, consultation_url
       from site_settings where id = 1`
    );
    const row = rows[0];
    if (!row) return DEFAULT_SETTINGS;
    return {
      email: row.email,
      whatsapp: row.whatsapp,
      instagram: row.instagram,
      tiktok: row.tiktok,
      discord: row.discord,
      github: row.github,
      consultationUrl: row.consultation_url || SITE.consultationUrl,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
});
