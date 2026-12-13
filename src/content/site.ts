/** Business facts. Only confirmed information belongs here. */
export const site = {
  name: "MASSTAB STUDIO",
  shortName: "MASSTAB",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  instagram: { handle: "@masstab_", url: "https://www.instagram.com/masstab_/" },
  /** Digits only, with country code. The link stays hidden while null. */
  phone: "+37477482400",
  email: "masstab.studio@gmail.com",
  whatsapp: null as string | null,
  /** Username without @. The link stays hidden while null. */
  telegram: null as string | null,
  /** Which part of each wide photograph stays visible when cropped, e.g. "60% 50%". */
  focus: { hero: "47.6% 50%", studio: "50% 50%" },
  /** Set to true at launch to let search engines index the site. */
  indexable: false,
};
