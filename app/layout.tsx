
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
  title: {
    default: "KIBOVIE — A life filled with possibility",
    template: "%s | KIBOVIE",
  },
  description:
    "Discover yourself, design your life, and grow little by little. KIBOVIE is your personal space for intentional living and meaningful growth.",
  applicationName: "KIBOVIE",
  keywords: [
    "KIBOVIE",
    "personal growth",
    "life planning",
    "goal setting",
    "habit building",
    "life design",
    "personal productivity",
  ],
  authors: [{ name: "KIBOVIE" }],
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
