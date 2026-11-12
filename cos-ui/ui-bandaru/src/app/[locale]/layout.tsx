// New Layout based on Locale
// src/app/[locale]/layout.tsx

import { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { locales, isValidLocale } from "@/lib/i18n/config";

import { Geist, Geist_Mono } from "next/font/google";

import "./../global.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { config } from "@fortawesome/fontawesome-svg-core";
config.autoAddCss = false; // Prevents Font Awesome from breaking Next.js hydration styles

// import { ThemeProvider } from '@/components/theme-provider';
import { ThemeProvider } from "./../components/theme-provider";

type Props = {
  children: ReactNode;
  params: Promise<{
    locale: string;
  }>;
};

// Official Next.js Metadata configuration
export const metadata: Metadata = {
  title: "CoreLogix",
  description: "Final Mile Operations",
  icons: {
    icon: "/icon.svg",
  },
  keywords: ["HTML", "SEO"],
  robots: {
    index: true,
    follow: false,
  },
};
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const themeScript = `
  (function() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  })();
`;

export async function generateStaticParams() {
  return locales.map((locale) => ({
    locale,
  }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  return (
    <html
      suppressHydrationWarning
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
