import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yamipatel.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Yami Patel | Frontend Developer | React.js & Next.js",
    template: "%s | Yami Patel",
  },
  description:
    "Explore Yami Patel's portfolio featuring React.js, Next.js, TypeScript, SaaS applications, healthcare platforms, responsive web development, and frontend engineering projects.",
  keywords: [
    "Yami Patel",
    "Frontend Developer",
    "React.js Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "SaaS Application Developer",
    "Figma to React Developer",
    "Freelance Web Developer",
    "Ahmedabad",
  ],
  authors: [{ name: profile.fullName }],
  creator: profile.fullName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Yami Patel | Frontend Developer | React.js & Next.js",
    description:
      "Explore Yami Patel's portfolio featuring React.js, Next.js, TypeScript, SaaS applications, healthcare platforms, responsive web development, and frontend engineering projects.",
    siteName: "Yami Patel Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yami Patel | Frontend Developer | React.js & Next.js",
    description:
      "Frontend Developer specializing in React.js, Next.js, TypeScript, SaaS interfaces, and responsive web applications.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${sora.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F5EF] text-[#202923] font-sans">
        {children}
      </body>
    </html>
  );
}
