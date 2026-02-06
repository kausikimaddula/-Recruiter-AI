import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeInitScript } from "@/components/ThemeInitScript";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RecruiterAI | Every Hire, Faster and Better",
  description:
    "RecruiterAI automates your hiring workflow—from AI screening to scheduling and follow-ups—so you can hire better, faster.",
  openGraph: {
    title: "RecruiterAI | Every Hire, Faster and Better",
    description:
      "Stop losing great candidates to slow, manual hiring processes. Let AI handle the heavy lifting while you focus on building your team.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <head>
        <ThemeInitScript />
      </head>
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
