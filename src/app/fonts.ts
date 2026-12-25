import { Onest } from "next/font/google";

/** One family for everything. Onest has Latin and Cyrillic, including Kazakh and Kyrgyz letters. */
export const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  display: "swap",
});
