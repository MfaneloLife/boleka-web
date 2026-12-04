import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/src/components/Providers";
import ErrorBoundary from "@/src/components/ErrorBoundary";
import PWAInit from "@/src/components/PWAInit";
import JsonLdOrganization from "@/src/components/JsonLdOrganization";
import { GoogleTagManager } from "@next/third-parties/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://eboleka.co.za"),
  title: "Boleka - Peer-to-Peer Sharing Platform",
  description: "A platform for sharing and requesting items with dual profiles for clients and businesses",
  applicationName: "Boleka",
  appleWebApp: {
    capable: true,
    title: "Boleka",
    statusBarStyle: "default",
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/icon-152x152.png", sizes: "152x152", type: "image/png" },
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
  },
  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'apple-mobile-web-app-title': 'BOLEKA',
    'msapplication-TileColor': '#f97316',
    'msapplication-TileImage': '/icons/icon-144x144.png',
    'Content-Security-Policy': [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://*.googletagmanager.com https://connect.facebook.net https://www.google-analytics.com https://ssl.google-analytics.com https://www.googletagservices.com https://www.googleadservices.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "img-src 'self' data: blob: https://pub-0bf9994c37384a93b6f02dc5dc60ec44.r2.dev https://img.clerk.com https://www.facebook.com https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com",
      "connect-src 'self' https://api.clerk.com https://*.clerk.com https://www.googletagmanager.com https://*.google-analytics.com https://region1.google-analytics.com https://analytics.google.com https://connect.facebook.net https://www.facebook.com",
      "font-src 'self' data: https://fonts.gstatic.com",
      "frame-src 'self' https://www.payfast.co.za https://accounts.clerk.com *.clerk.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self' https://www.payfast.co.za"
    ].join('; ')
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
  themeColor: '#f97316',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="BOLEKA" />
        <meta name="msapplication-TileColor" content="#f97316" />
        <meta name="msapplication-TileImage" content="/icons/icon-144x144.png" />
        <meta name="theme-color" content="#f97316" />
        <link rel="apple-touch-icon" sizes="152x152" href="/icons/icon-152x152.png" />
        <link rel="apple-touch-icon" sizes="192x192" href="/icons/icon-192x192.png" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased overflow-x-hidden`}>
        {/* Google Tag Manager (GA4 + Meta Pixel unified) — rendered only when configured */}
        {gtmId && <GoogleTagManager gtmId={gtmId} />}
        {/* JSON-LD structured data for Google Knowledge Graph & rich results */}
        <JsonLdOrganization />
        <ErrorBoundary>
          {/* Client-side providers (Clerk) */}
          <Providers>{children}</Providers>
        </ErrorBoundary>
        {/* PWA service worker registration & install prompt */}
        <PWAInit />
      </body>
    </html>
  );
}
