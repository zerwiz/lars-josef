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
  title: "Lars-Josef Lindbom — Building Services Manager",
  description:
    "Building Services Manager / Site Supervisor. Professional CV for Lars-Josef Lindbom — hands-on fixer, project coordinator, and technical problem-solver based in Sippola, Kouvola, Finland.",
  keywords: [
    "Lars-Josef Lindbom",
    "CV",
    "Building Services Manager",
    "Site Supervisor",
    "Construction Management",
    "Data Center Facilities",
    "Kouvola",
    "Finland",
  ],
  authors: [{ name: "Lars-Josef Lindbom" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Lars-Josef Lindbom — Building Services Manager / Site Supervisor",
    description:
      "Professional CV — hands-on fixer, project coordinator, and technical problem-solver.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
