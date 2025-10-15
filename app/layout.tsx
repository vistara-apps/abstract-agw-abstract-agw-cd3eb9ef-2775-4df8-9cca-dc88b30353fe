import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DeFi OmniView - Your Unified DeFi Command Center",
  description: "A dApp that provides a single, consolidated view of DeFi assets and activities across multiple chains, coupled with intelligent recommendations for optimal swaps and yield strategies.",
  keywords: ["DeFi", "Abstract", "AGW", "Portfolio", "Cross-chain", "Yield", "Swap"],
  openGraph: {
    title: "DeFi OmniView",
    description: "Your Unified DeFi Command Center",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
