"use client"
import classes from "./projects.module.css";
import { useTranslation } from "react-i18next";
import projectData from "../../data/projects.json";
import Project from "../project/project";
import useSectionObserver from "@/hooks/useSectionObserver";

const Projects = () => {

    const { t, i18n } = useTranslation();
    const { ref, isVisible } = useSectionObserver("projects");

    const language = i18n.language;

    return <div className={`${classes.container} ${isVisible ? classes.showContainerClass : ""}`}
        id="projects"
        ref={ref}>
        <div className={classes.header}>
            <h1 className={classes.title}>
                {t("projects")}
            </h1>
            <p className={classes.overview}>
                {t("projectsOverview")}
            </p>
        </div>
        <div className={classes.projects}>
            {
                projectData.map((project) =>
                    <Project
                        key={project.id}
                        image={project.images[0]}
                        title={project.title[language]}
                        description={project.description[language]}
                        liveLink={project.links?.live}
                    />
                )
            }
        </div>
        <h2 className={classes.h2}>
            GitHub repository for each project available upon request
        </h2>
    </div>
};
export default Projects;