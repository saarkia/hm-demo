import type { Metadata, Viewport } from "next";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import BrazeInitializer from "@/components/BrazeInitializer";
import AppHeader from "@/components/AppHeader";

export const metadata: Metadata = {
  title: "H&M",
  description: "H&M - Fashion and quality at the best price",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "H&M",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[var(--hm-light-gray)]">
        <BrazeInitializer />
        <div className="mobile-container safe-area-top">
          <AppHeader />
          <main className="pb-24 hide-scrollbar overflow-y-auto min-h-screen">
            {children}
          </main>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
