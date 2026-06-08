import type { Metadata } from "next";
import { Sora, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://truevera.com'),
  title: {
    default: 'TRUEVERA — The Operating System for Recruitment Agencies',
    template: '%s — TRUEVERA'
  },
  description: 'A unified platform designed to automate workflows, streamline operations, and help recruitment agencies scale smarter.',
  keywords: [
    'recruitment software',
    'recruitment agency platform',
    'recruitment automation',
    'candidate management',
    'recruitment operations',
    'staffing agency software',
    'AI recruitment',
    'hiring workflow automation'
  ],
  authors: [{ name: 'TRUEVERA' }],
  creator: 'TRUEVERA',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://truevera.com',
    siteName: 'TRUEVERA',
    title: 'TRUEVERA — The Operating System for Recruitment Agencies',
    description: 'A unified platform designed to automate workflows, streamline operations, and help recruitment agencies scale smarter.',
    images: [{
      url: '/og-image.png',
      width: 1200,
      height: 630,
      alt: 'TRUEVERA — Recruitment OS'
    }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TRUEVERA — The Operating System for Recruitment Agencies',
    description: 'A unified platform designed to automate workflows, streamline operations, and help recruitment agencies scale smarter.',
    images: ['/og-image.png'],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${dmSans.variable}`}>
      <body className="font-body bg-navy text-white antialiased">
        <Navbar />
        <main>
          <div
            style={{
              animation: 'pageFadeIn 400ms cubic-bezier(0.16, 1, 0.3, 1) forwards'
            }}
          >
            {children}
          </div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
