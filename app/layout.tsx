import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers"; 
import { Toaster } from "sonner";
import { UserActivityTracker } from "@/components/UserActivityTracker";
import { PWARegister } from "@/components/PWARegister";
import { SyncManager } from "@/components/SyncManager";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "Examination Simulator",
  description: "Practice for your WASSCE/JAMB exams with real questions.",
  manifest: "/manifest.json",
  openGraph: {
    title: "Examination Simulator",
    description: "Practice for your WASSCE/JAMB exams with real questions.",
    url: "/",
    siteName: "Prepadi",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Examination Simulator",
    description: "Practice for your WASSCE/JAMB exams with real questions.",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Prepadi",
  },
};

export const viewport: Viewport = {
  themeColor: "#4B71FE",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* PWA Meta Tags */}
        <meta name="application-name" content="Prepadi" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Prepadi" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        
        {/* Apple Touch Icons */}
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        
        {/* Apple Splash Screens - Blue background */}
        <link
          rel="apple-touch-startup-image"
          media="screen and (device-width: 430px) and (device-height: 932px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
          href="/splash/iphone-14-pro-max.png"
        />
        <link
          rel="apple-touch-startup-image"
          media="screen and (device-width: 393px) and (device-height: 852px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
          href="/splash/iphone-14-pro.png"
        />
        <link
          rel="apple-touch-startup-image"
          media="screen and (device-width: 428px) and (device-height: 926px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
          href="/splash/iphone-13-pro-max.png"
        />
        <link
          rel="apple-touch-startup-image"
          media="screen and (device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
          href="/splash/iphone-13-pro.png"
        />
        
        {/* Fallback splash */}
        <link
          rel="apple-touch-startup-image"
          href="/splash/default.png"
        />
      </head>
      <body className={`${plusJakartaSans.className} antialiased`}>
        <Providers>
          <PWARegister />
          <SyncManager />
          <UserActivityTracker />
          <main className="min-h-screen bg-gray-50">
            {children}
          </main>
          <Toaster position="top-center" richColors />
        </Providers>
      </body>
    </html>
  );
}
