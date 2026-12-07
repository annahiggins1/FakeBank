import { AppShell } from "@/components/layout/AppShell";
import { SnowLayer } from "@/components/layout/SnowLayer";
import { isLabEnabled } from "@/lib/lab/config";
import type { Metadata } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
});

export const metadata: Metadata = {
  title: {
    default: "\u{1F384} FakeBank Holiday Edition — Cedar Grove Financial",
    template: "%s · FakeBank \u{1F384}",
  },
  description:
    "Festive fictional online banking interface for authorized cybersecurity training.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA">
      <body className={`${sourceSans.variable} ${sourceSerif.variable} font-sans antialiased`}>
        <SnowLayer />
        <AppShell rawName={isLabEnabled()}>{children}</AppShell>
      </body>
    </html>
  );
}
