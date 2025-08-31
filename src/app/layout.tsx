import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Design Beyond Walls | Premium Wallpapers & Artistic Décor",
  description: "Transform your space with luxury wallpapers, modern murals, and artful décor. Curated collections for inspired living. Custom design services available.",
  keywords: "luxury wallpaper, modern murals, artistic home decor, premium wall coverings, custom wallpaper design, interior design wallpaper",
  authors: [{ name: "Design Beyond Walls" }],
  openGraph: {
    title: "Design Beyond Walls | Premium Wallpapers & Artistic Décor",
    description: "Transform your space with luxury wallpapers, modern murals, and artful décor.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Design Beyond Walls | Premium Wallpapers & Artistic Décor", 
    description: "Transform your space with luxury wallpapers, modern murals, and artful décor.",
  },
  robots: "index, follow",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://designbeyondwalls.com" />
        <meta name="theme-color" content="#0a0a0a" />
      </head>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}