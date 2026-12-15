import type { Metadata } from "next";
import { Archivo_Black, Caveat, Josefin_Sans, Rubik_Distressed } from "next/font/google";
import "./globals.css";

const archivo = Archivo_Black({ weight: "400", subsets: ["latin"], variable: "--font-archivo" });
const josefin = Josefin_Sans({ subsets: ["latin"], variable: "--font-josefin" });
// Free stand-in for "A Love of Thunder" until the licensed file arrives.
const rubik = Rubik_Distressed({ weight: "400", subsets: ["latin"], variable: "--font-rubik-distressed" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" });

export const metadata: Metadata = {
  title: "Bradley Gaskin | Official Website",
  description:
    "The official website of country artist Bradley Gaskin: the new album Unfinished Business, music videos, stories behind the songs, and merch.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${josefin.variable} ${rubik.variable} ${caveat.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
