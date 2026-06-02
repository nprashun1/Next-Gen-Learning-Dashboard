import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "AETHERIA // Next-Gen Student Dashboard",
  description:
    "Experience the future of education with hardware-accelerated learning metrics, interactive gamified stats, and instant server-rendered course progress.",
  keywords: [
    "Next.js",
    "Supabase",
    "Framer Motion",
    "Tailwind CSS",
    "Bento Grid Dashboard",
    "EdTech UI",
    "Aetheria Platform",
  ],
  authors: [{ name: "Dev Team" }],
  openGraph: {
    title: "Aetheria - Futuristic Student Dashboard",
    description:
      "A gorgeous Bento Grid dashboard with smooth spring-physics micro-interactions and Supabase Server Components.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050507] text-[#f4f4f7]">
        <div className="glowing-grid" />

        {children}
      </body>
    </html>
  );
}
