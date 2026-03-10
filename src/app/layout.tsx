import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Business Network Club (BNC) | Connecting Businesses. Creating Opportunities.",
  description: "Business Network Club (BNC) is a premier business networking community in Vijayawada, Andhra Pradesh. Join us to connect with entrepreneurs, generate referrals, attend exclusive events, and grow your business.",
  keywords: "Business Network Club, BNC, networking, Vijayawada, Andhra Pradesh, entrepreneurs, business referrals, events",
  authors: [{ name: "Business Network Club" }],
  openGraph: {
    title: "Business Network Club (BNC)",
    description: "Connecting Businesses. Creating Opportunities.",
    url: "https://www.bnc.business",
    siteName: "BNC",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Network Club (BNC)",
    description: "Connecting Businesses. Creating Opportunities.",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0f1e" />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
