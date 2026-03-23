import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IB Academy — Investment Banking Learning Platform",
  description: "Master investment banking from scratch. Interactive lessons, 70+ practice questions, live DCF/LBO calculators, and an AI tutor. Free.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body style={{ background: 'var(--bg-base)', color: 'var(--text-1)' }} className="antialiased">
        {children}
      </body>
    </html>
  );
}
