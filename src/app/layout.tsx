import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AetherData — AI-Driven Data Automation Platform",
  description: "Next-generation autonomous data pipelines, anomaly detection, and schema synthesis engineered for developers.",
  openGraph: {
    title: "AetherData — AI-Driven Data Automation Platform",
    description: "Next-generation autonomous data pipelines, anomaly detection, and schema synthesis engineered for developers.",
    type: "website",
    locale: "en_US",
    url: "https://aetherdata.ai",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#172B36] text-[#F1F6F4] font-sans selection:bg-[#FFC801] selection:text-[#172B36]">{children}</body>
    </html>
  );
}
