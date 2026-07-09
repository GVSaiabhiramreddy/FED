import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BA Hospitality | Elevating Experiences",
  description:
    "BA Hospitality — a premium hospitality brand. Discover Hotel Himalayan, our signature restaurant, bar, and unforgettable experiences at Jolly Grant, Dehradun.",
  keywords: [
    "BA Hospitality",
    "Hotel Himalayan",
    "luxury hospitality",
    "Dehradun hotel",
    "Jolly Grant restaurant",
    "premium dining",
  ],
  icons: {
    icon: "/images/ba-logo.png",
  },
  openGraph: {
    title: "BA Hospitality | Elevating Experiences",
    description: "Premium hospitality brand featuring Hotel Himalayan — where every moment is crafted to perfection.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased bg-dark-bg text-text-primary`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}