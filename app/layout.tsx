import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Header from "./components/Header";
import Background from "./components/Background";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Self-hosted so builds don't depend on the font URLs Google Fonts returns.
// Variable font (latin subset): one file covers both weights we use.
const nunito = localFont({
  src: "./fonts/Nunito-latin.woff2",
  variable: "--font-nunito",
  weight: "600 700",
  display: "swap",
});

export const metadata: Metadata = {
  title: "skaiTF",
  description: "Personal portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        <Background />
        <Header />
        {children}
      </body>
    </html>
  );
}
