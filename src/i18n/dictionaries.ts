import en from "./dictionaries/en.json";
import hy from "./dictionaries/hy.json";
import ru from "./dictionaries/ru.json";
import type { Locale } from "./config";

/** English defines the shape; a missing key in hy or ru is a type error. */
export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = { en, hy, ru };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
