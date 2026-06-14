import type { Metadata } from "next";
import { DM_Sans, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { AppProviders } from "@/components/providers";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-label",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Clerkly — Filing operations",
    template: "%s · Clerkly",
  },
  description:
    "Track filings, documents, deadlines, and renewals in one place — from intake through completion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(plusJakarta.variable, dmSans.variable, spaceGrotesk.variable)}
    >
      <body className={cn("min-h-screen font-sans antialiased", dmSans.className)}>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
