import classes from "./page.module.css";
import HomeHeader from "@/components/homeHeader/homeHeader";
import Projects from "@/components/projects/projects";
import TechStack from "@/components/techStack/techStack";

export default function Home() {
  return (
    <div className={classes.page}>
      <HomeHeader />
      <TechStack />
      <Projects />
    </div>
  );
}
