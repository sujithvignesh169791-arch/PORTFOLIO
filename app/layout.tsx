import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Instrument_Serif, Caveat } from "next/font/google";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { LanguageProvider } from "@/lib/i18n";
import { PortfolioModalsProvider } from "@/components/ui/PortfolioModalsContext";
import TechnicalBackground from "@/components/ui/TechnicalBackground";
import DeferredOverlays from "@/components/ui/DeferredOverlays";
import { SITE_URL, PERSON } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-ui",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-script",
});

const DESCRIPTION = PERSON.tagline;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PERSON.name} — ${PERSON.jobTitle}`,
    template: "%s",
  },
  description: DESCRIPTION,
  keywords: [
    "Sujithkumar P",
    "Full Stack Developer",
    "React.js",
    "Next.js",
    "Python",
    "FastAPI",
    "Node.js",
    "Portfolio",
    "LEXIAI",
    "AI Monk",
  ],
  authors: [{ name: PERSON.name, url: SITE_URL }],
  creator: PERSON.name,
  openGraph: {
    title: `${PERSON.name} — ${PERSON.jobTitle}`,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: `${PERSON.name} — Portfolio V2`,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/projects/lexiai-preview.png",
        width: 1280,
        height: 800,
        alt: "Sujithkumar P — Full Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PERSON.name} — ${PERSON.jobTitle}`,
    description: DESCRIPTION,
    images: ["/images/projects/lexiai-preview.png"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSON.name,
  jobTitle: PERSON.jobTitle,
  email: `mailto:${PERSON.email}`,
  url: SITE_URL,
  sameAs: PERSON.sameAs,
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${inter.variable} ${instrumentSerif.variable} ${caveat.variable}`}
    >
      <body>
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
        <ThemeProvider>
          <LanguageProvider>
            <PortfolioModalsProvider>
              <TechnicalBackground />
              <SmoothScroll>{children}</SmoothScroll>
              <DeferredOverlays />
            </PortfolioModalsProvider>
          </LanguageProvider>
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
