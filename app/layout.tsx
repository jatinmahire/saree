import type { Metadata } from "next";
import { Marcellus, Karla, Noto_Serif_Gujarati } from "next/font/google";
import { CartProvider } from "@/lib/cart";
import { shop } from "@/lib/shop";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marcellus",
});

const karla = Karla({
  subsets: ["latin"],
  variable: "--font-karla",
});

const gujarati = Noto_Serif_Gujarati({
  weight: ["400", "600"],
  subsets: ["gujarati"],
  variable: "--font-noto-gujarati",
});

export const metadata: Metadata = {
  title: `${shop.name} — Sarees from Surat`,
  description:
    "Handpicked silk, bandhani, georgette and cotton sarees from our shop in Surat's textile market. Order on WhatsApp, cash on delivery in Surat, courier across India.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${marcellus.variable} ${karla.variable} ${gujarati.variable}`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col antialiased" suppressHydrationWarning>
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
