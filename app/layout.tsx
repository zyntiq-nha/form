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
  title: "Zyntiq | Master Industry-Ready Skills",
  description: "Learn practical, job-oriented courses designed for real-world success. Join Zyntiq and fast-track your career with our expert-led modules.",
  keywords: ["online courses", "industry-ready skills", "career growth", "Zyntiq", "practical learning"],
  authors: [{ name: "Zyntiq Team" }],
  openGraph: {
    title: "Zyntiq | Master Industry-Ready Skills",
    description: "Learn practical, job-oriented courses designed for real-world success.",
    url: "https://zyntiq.com",
    siteName: "Zyntiq",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zyntiq | Master Industry-Ready Skills",
    description: "Learn practical, job-oriented courses designed for real-world success.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
