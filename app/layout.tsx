import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import PlausibleProvider from "next-plausible";
import "./globals.css";

// 1. Upgraded Fonts: Clean Inter for text, JetBrains Mono for code/technical accents
const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-sans" 
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"], 
  variable: "--font-mono" 
});

// 2. Complete SEO Rebrand to DevSeek
let title = "DevSeek | Engineering Intelligence Engine";
let description =
  "An open-source AI search and synthesis engine built specifically for software engineers. Powered by Gemini and Exa AI.";
let url = "https://devseek.app"; // Update this when you deploy to Vercel!
let ogimage = "https://devseek.app/og-image.png"; // You'll want to make a dark mode OG image later
let sitename = "DevSeek";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    images: [ogimage],
    title,
    description,
    url: url,
    siteName: sitename,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [ogimage],
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Inject the CSS variables for both fonts into the HTML tag
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        {/* Updated analytics domain */}
        <PlausibleProvider domain="devseek.app" />
      </head>
      <body
        // 3. Global Dark Mode Anchor: Applies the slate-950 background globally
        // Also enables antialiasing for crisp font rendering
        className="flex min-h-screen flex-col justify-between bg-slate-950 text-slate-200 font-sans antialiased selection:bg-violet-500/30 selection:text-violet-100"
      >
        {children}
      </body>
    </html>
  );
}