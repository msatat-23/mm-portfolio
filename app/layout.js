import "./globals.css";
import ThemeContextProvider from "@/contexts/theme-context/themeContext";
import ActiveSectionContextProvider from "@/contexts/active-context/activeContext";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";
import { Suspense } from "react";
import FallBack from "@/components/fallback/fallback";
import InitLanguage from "@/components/initLanguage/initLanguage";
import "../utils/i18n";
import { Poppins, Cairo, Space_Grotesk } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-cairo",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-hero",
});

export const metadata = {
  metadataBase: new URL("https://muhammad-msatat.netlify.app/"),
  title: {
    default: "Muhammad Msatat | Front-End Developer",
    template: "%s | Muhammad Msatat",
  },
  description:
    "Muhammad Msatat is a Front-End Developer building modern, responsive, and user-focused web applications with React, Next.js, and JavaScript.",
  keywords: [
    "Muhammad Msatat",
    "Front-End Developer",
    "React Developer",
    "Next.js Developer",
    "JavaScript Developer",
    "Portfolio",
    "Web Developer",
  ],
  authors: [{ name: "Muhammad Msatat" }],
  creator: "Muhammad Msatat",
  publisher: "Muhammad Msatat",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Muhammad Msatat | Front-End Developer",
    description:
      "Portfolio of Muhammad Msatat, a Front-End Developer specializing in React, Next.js, and modern web interfaces.",
    url: "https://muhammad-msatat.netlify.app/",
    siteName: "Muhammad Msatat Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/pic.jpg",
        width: 1200,
        height: 630,
        alt: "Muhammad Msatat Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Msatat | Front-End Developer",
    description:
      "Portfolio of Muhammad Msatat, a Front-End Developer specializing in React, Next.js, and modern web interfaces.",
    images: ["/images/pic.jpg"],
  },
  icons: {
    icon: "/icondark.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${poppins.variable} ${cairo.variable} ${spaceGrotesk.variable}`}
    >
      <body>
        <Suspense fallback={<FallBack />}>
          <ActiveSectionContextProvider>
            <ThemeContextProvider>
              <InitLanguage />
              <Navbar />
              {children}
              <Footer />
            </ThemeContextProvider>
          </ActiveSectionContextProvider>
        </Suspense>
      </body>
    </html>
  );
}