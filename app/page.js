import FallBack from "@/components/fallback/fallback";
import classes from "./page.module.css";
import HomeHeader from "@/components/homeHeader/homeHeader";
import Projects from "@/components/projects/projects";
import TechStack from "@/components/techStack/techStack";
import { Suspense } from "react";

export default function Home() {
  return (
    <Suspense fallback={<FallBack />}>
      <main className={classes.page}>
        <HomeHeader />
        <TechStack />
        <Projects />
      </main>
    </Suspense>
  );
}
