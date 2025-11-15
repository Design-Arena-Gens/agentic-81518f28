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
  title: "AviCure | Connected Healthcare Super-App",
  description:
    "AviCure is a unified healthcare experience for patients, doctors, labs, hospitals, and administrators.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-slate-950 text-slate-50 antialiased min-h-screen`}
      >
        <div className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col px-5 pb-8 pt-6">
          {children}
        </div>
      </body>
    </html>
  );
}
