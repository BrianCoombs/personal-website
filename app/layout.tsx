import type { Metadata } from "next";
import { Bowlby_One, Bungee, Familjen_Grotesk, Press_Start_2P } from "next/font/google";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import "./globals.css";

const body = Familjen_Grotesk({ variable: "--font-body", subsets: ["latin"] });
const display = Bowlby_One({ variable: "--font-heading", weight: "400", subsets: ["latin"] });
// The lettering PickFlick and Sushi Ledger use on their own pages
const store = Bungee({ variable: "--font-store", weight: "400", subsets: ["latin"], preload: false });
const pixel = Press_Start_2P({ variable: "--font-pixel", weight: "400", subsets: ["latin"], preload: false });

// Saved choice first, then the device's setting
const themeScript = `try{var t=localStorage.getItem("theme");document.documentElement.classList.toggle("dark",t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)}catch(e){}`;

export const metadata: Metadata = {
  title: "Brian Coombs - AI Engineer",
  description: "AI engineer passionate about helping companies and non-profits use AI to automate monotony and create wow moments. Currently at Malleable AI.",
  keywords: ["AI Engineer", "Machine Learning", "Automation", "Austin, TX", "Malleable AI", "Brian Coombs"],
  authors: [{ name: "Brian Coombs" }],
  creator: "Brian Coombs",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://briancoombs.com",
    siteName: "Brian Coombs",
    title: "Brian Coombs - AI Engineer",
    description: "AI engineer passionate about helping companies and non-profits use AI to automate monotony and create wow moments.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brian Coombs - AI Engineer",
    description: "AI engineer passionate about helping companies and non-profits use AI to automate monotony and create wow moments.",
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
    <html
      lang="en"
      className={`${body.variable} ${display.variable} ${store.variable} ${pixel.variable}`}
      suppressHydrationWarning
    >
      <head>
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
