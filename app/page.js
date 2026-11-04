
import classes from "./page.module.css";
import HomeHeader from "@/components/homeHeader/homeHeader";
import Projects from "@/components/projects/projects";
import TechStack from "@/components/techStack/techStack";
import Experience from "@/components/experience/experience";
import ContactSection from "@/components/contactSection/contactSection";

export default function Home() {

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Muhammad Msatat",
    jobTitle: "Full Stack Engineer",
    url: "https://muhammad-msatat.netlify.app/",
    sameAs: [
      "https://github.com/msatat-23",
      "https://www.linkedin.com/in/muhammad-msatat",
    ],
    knowsAbout: ["TypeScript", "React", "Next.js", "NestJS", "PostgreSQL", "Prisma", "REST API design"],
  };



  return (
    <main className={classes.page}>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={
          { __html: JSON.stringify(personJsonLd) }
        } />

      <HomeHeader />
      <TechStack />
      <Experience />
      <Projects />
      <ContactSection />

    </main>
  );
}
