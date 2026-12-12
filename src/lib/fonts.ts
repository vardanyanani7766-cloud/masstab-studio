import { Manrope, Noto_Sans_Armenian, Noto_Serif_Armenian, Noto_Serif_Display } from "next/font/google";

const sans = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-manrope" });
const serif = Noto_Serif_Display({ subsets: ["latin", "cyrillic"], variable: "--font-serif-display" });
const sansHy = Noto_Sans_Armenian({ subsets: ["armenian"], variable: "--font-sans-hy" });
const serifHy = Noto_Serif_Armenian({ subsets: ["armenian"], variable: "--font-serif-hy" });

export const fontVariables = [sans, serif, sansHy, serifHy].map((f) => f.variable).join(" ");
