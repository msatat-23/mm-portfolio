import "./globals.css";
import ThemeContextProvider from "@/contexts/theme-context/themeContext";
import ActiveSectionContextProvider from "@/contexts/active-context/activeContext";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";
import { Suspense } from "react";
import FallBack from "@/components/fallback/fallback";
import InitLanguage from "@/components/initLanguage/initLanguage";
import "../utils/i18n";



export const metadata = {
  title: "Muhammad Msatat | React & Next.js Front-End Developer",
  description:
    "Explore the portfolio of Muhammad Msatat, a Front-End Developer building modern, responsive web applications using React.js, Next.js, and JavaScript.",
  keywords: [
    "Muhammad Msatat",
    "Front-End Developer",
    "React Developer",
    "Next.js Developer",
    "JavaScript Developer",
  ],
  icons: {
    icon: "/icondark.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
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
