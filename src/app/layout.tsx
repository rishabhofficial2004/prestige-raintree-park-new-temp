import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AnalyticsProvider from "@/components/AnalyticsProvider";
import ToasterProvider from "@/components/ToasterProver";


const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Prestige Raintree Park",
  description:
    "Explore premium residential properties by Prestige in East Bangalore",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet"/>
        <link href="https://fonts.googleapis.com/css2?family=Urbanist:wght@400;600;700&display=swap" rel="stylesheet"/>


      </head>
      <body className={inter.className}>
    
        <AnalyticsProvider />
          <ToasterProvider />
        {children}
      </body>
    </html>
  );
}
