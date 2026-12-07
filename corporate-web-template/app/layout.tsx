import type { Metadata } from "next";

import "./globals.css";

import SplashScreen from "@/components/layout/SplashScreen";
import Navbar from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: {
    default: "Corporate",
    template: "%s | Corporate",
  },
  description:
    "Modern, hızlı ve yönetilebilir kurumsal web çözümleri.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
        <SplashScreen>
          <main>
            <Navbar />
            {children}
          </main>
        </SplashScreen>
      </body>
    </html>
  );
}