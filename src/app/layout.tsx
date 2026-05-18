import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lars-Josef Lindbom — CV",
  description:
    "Entreprenör, Arbetsledare & Maskinförare. Professionell CV för Lars-Josef Lindbom från Sippola, Finland.",
  keywords: [
    "Lars-Josef Lindbom",
    "CV",
    "Entreprenör",
    "Arbetsledare",
    "Maskinförare",
  ],
  authors: [{ name: "Lars-Josef Lindbom" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Lars-Josef Lindbom — CV",
    description:
      "Entreprenör, Arbetsledare & Maskinförare. Professionell CV.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
