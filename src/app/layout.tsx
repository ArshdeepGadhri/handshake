import type { Metadata } from "next";
import { Barlow, Instrument_Serif } from "next/font/google";
import { brand } from "@/lib/brand";
import SplashScreen from "@/components/shared/SplashScreen";
import ShaderBackground from "@/components/shared/ShaderBackground";
import "./globals.css";

const barlow = Barlow({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: brand.appName,
  description: brand.description,
  applicationName: brand.name,
  appleWebApp: {
    title: brand.name,
    statusBarStyle: "default",
    capable: true,
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export const viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${instrumentSerif.variable} h-full antialiased font-sans`}
    >
      <body className="min-h-full flex flex-col">
        <ShaderBackground />
        <SplashScreen />
        {children}
      </body>
    </html>
  );
}
