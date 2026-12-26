import type { Metadata } from "next";
import { Caprasimo, Figtree } from "next/font/google";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { barColor } from "@/lib/theme";
import "./font-stand-ins.css";
import "./globals.css";

// Until these arrive, stand-ins of the same width and height hold their place (font-stand-ins.css).
const caprasimo = Caprasimo({ variable: "--font-caprasimo", weight: "400", subsets: ["latin"], adjustFontFallback: false, fallback: ["Caprasimo Georgia", "Caprasimo Noto", "Caprasimo DejaVu"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], adjustFontFallback: false, fallback: ["Figtree Arial", "Figtree Roboto", "Figtree DejaVu"] });

// Dark unless the visitor picked light; set before the first paint
const themeScript = `try{if(localStorage.getItem("theme")==="light"){document.documentElement.classList.remove("dark");document.querySelector("meta[name=theme-color]").content="${barColor.light}"}}catch(e){}`;

export const metadata: Metadata = {
  title: "Brian Coombs - Co-Founder of Malleable AI",
  description: "Co-founder of Malleable AI, passionate about helping companies and non-profits use AI to automate monotony and create wow moments.",
  keywords: ["Co-Founder", "AI Engineer", "Machine Learning", "Automation", "Austin, TX", "Malleable AI", "Brian Coombs"],
  authors: [{ name: "Brian Coombs" }],
  creator: "Brian Coombs",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://briancoombs.com",
    siteName: "Brian Coombs",
    title: "Brian Coombs - Co-Founder of Malleable AI",
    description: "Co-founder of Malleable AI, passionate about helping companies and non-profits use AI to automate monotony and create wow moments.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brian Coombs - Co-Founder of Malleable AI",
    description: "Co-founder of Malleable AI, passionate about helping companies and non-profits use AI to automate monotony and create wow moments.",
    creator: "@briancoombs",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${caprasimo.variable} ${figtree.variable}`} suppressHydrationWarning>
      <head>
        <meta name="theme-color" content={barColor.dark} suppressHydrationWarning />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <a href="#main" className="skip-link">Skip to content</a>
        <Navigation />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
