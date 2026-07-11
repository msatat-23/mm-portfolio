import FallBack from "@/components/fallback/fallback";
import classes from "./page.module.css";
import HomeHeader from "@/components/homeHeader/homeHeader";
import Projects from "@/components/projects/projects";
import TechStack from "@/components/techStack/techStack";
import { Suspense } from "react";
import ContactSection from "@/components/contactSection/contactSection";

export default function Home() {

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Muhammad Msatat",
    jobTitle: "Front-End Developer",
    url: "https://muhammad-msatat.netlify.app/",
    sameAs: [
      "https://github.com/msatat-23",
      "https://www.linkedin.com/in/muhammad-msatat",
    ],
    knowsAbout: ["React", "Next.js", "JavaScript", "Frontend Development"],
  };



  return (
    <Suspense fallback={<FallBack />}>
      <main className={classes.page}>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={
            { __html: JSON.stringify(personJsonLd) }
          } />

        <HomeHeader />
        <TechStack />
        <Projects />
        <ContactSection />

      </main>
    </Suspense>
  );
}
