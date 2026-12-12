/** The six services double as portfolio categories. Labels live in the dictionaries. */
export const categories = ["arch", "urban", "interior", "landscape", "industrial", "exhibition"] as const;
export type Category = (typeof categories)[number];
