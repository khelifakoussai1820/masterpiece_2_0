import {
  Geist,
  Geist_Mono,
  Poppins,
  Bodoni_Moda,
  Cormorant_Garamond,
  Sora,
} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--next-font-poppins",
  subsets: ["latin"],
});

const bodoniModa = Bodoni_Moda({
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--next-font-bodoni-moda",
  subsets: ["latin"],
});

const cormorantGaramond = Cormorant_Garamond({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--next-font-cormorant-garamond",
  subsets: ["latin"],
});

const sora = Sora({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  variable: "--next-font-sora",
  subsets: ["latin"],
});
export const metadata = {
  title: "The Story Will Start Soon",
  description: "A birthday story, counting down to something special.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} ${bodoniModa.variable} ${cormorantGaramond.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
