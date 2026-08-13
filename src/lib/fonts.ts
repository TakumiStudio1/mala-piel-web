import { Bodoni_Moda, Inter } from "next/font/google";

/**
 * Encapsulated in one module so the editorial serif / neutral sans pair can
 * be swapped for the final brand typefaces without touching call sites.
 */
export const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
