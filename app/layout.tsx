import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LoadingScreen } from "@/components/loading-screen";
import { GlassCursor } from "@/components/ui/glass-cursor";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Personal Portfolio",
  description: "My personal portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <GlassCursor />
        <LoadingScreen />
        {children}
      </body>
    </html>
  );
}
