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
  title: "MM_PORTFOLIO",
  description: "THANK YOU FOR VISITING MY PORTFOLIO ... MUHAMMAD MSATAT.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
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
