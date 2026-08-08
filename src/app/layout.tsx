import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileBottomNavigation } from "@/components/layout/MobileBottomNavigation";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DOS Arena - Compete. Prove. Dominate.",
    template: "%s | DOS Arena"
  },
  description:
    "Secure tournaments. Verified results. Human-reviewed fair play for BGMI and Free Fire esports.",
  icons: {
    icon: "/assets/dos-arena/logos/dos-arena-logo.svg"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F8FAFC"
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileBottomNavigation />
      </body>
    </html>
  );
}
