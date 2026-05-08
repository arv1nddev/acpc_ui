import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import TourProvider from "@/components/onboarding/TourProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SaaS Onboarding Demo",
  description: "Modern SaaS onboarding tour system built with Next.js and Driver.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${inter.className} min-h-full flex flex-col bg-gray-50 dark:bg-[#0A0A0A] text-gray-900 dark:text-gray-100`}>
        <TourProvider>
          {children}
        </TourProvider>
      </body>
    </html>
  );
}
