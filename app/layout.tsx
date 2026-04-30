import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import GlobalPopupAd from "@/components/GlobalPopupAd";
import Providers from "./Providers";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ORCA FLOW | الإدارة الصناعية واللوجستية",
  description: "عصب الإدارة الصناعية واللوجستية. السيطرة التامة من خط الإنتاج إلى رف المعرض.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <Providers>
          <Toaster 
            position="top-center"
            toastOptions={{
              style: {
                background: '#0a0a0c',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '1rem',
                padding: '1rem 1.5rem',
                fontWeight: 'bold',
                fontSize: '14px',
                fontFamily: 'inherit'
              },
              success: {
                iconTheme: {
                  primary: '#FF9900',
                  secondary: '#fff',
                },
              },
            }}
          />
          <GlobalPopupAd />
          {children}
        </Providers>
      </body>
    </html>
  );
}
