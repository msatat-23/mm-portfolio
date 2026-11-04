"use client";

import classes from "./projects.module.css";
import { useTranslation } from "react-i18next";
import projectData from "../../data/projects.json";
import Project from "../project/project";
import useRevealOnScroll from "@/hooks/useRevealOnScroll";
import useActiveSectionObserver from "@/hooks/useActiveSectionObserver";
import mergeRefs from "@/utils/mergeRefs";
import Min3DBackground from "../3DBackground/min3DBackground";

const Projects = () => {

    const { t, i18n } = useTranslation();

    const { ref: revealRef, hasEntered } = useRevealOnScroll(
        {
            threshold: 0.1,
            once: true,
        });

    const { ref: activeRef } = useActiveSectionObserver("projects",
        {
            threshold: 0.1,
            rootMargin: "-80px 0px -25% 0px",
        });

    const combinedRef = mergeRefs(revealRef, activeRef);

    const language = i18n.language;
    return (
        <section
            className={`${classes.container} ${hasEntered ? classes.showContainerClass : ""}`}
            id="projects"
            ref={combinedRef}
            aria-labelledby="projects-title">

            <Min3DBackground />

            <div className={classes.header}>
                <h2
                    className={classes.title}
                    id="projects-title">
                    {t("projects")}
                </h2>
                <p className={classes.overview}>{t("projectsOverview")}</p>
            </div>

            <div className={classes.projects}>
                {
                    projectData.map((project, index) => (
                        <Project
                            key={project.id}
                            id={project.id}
                            index={index}
                            image={project.cardImage?.src ?? project.images[0]}
                            imageFit={project.cardImage?.fit}
                            imagePosition={project.cardImage?.position}
                            title={project.title[language]}
                            description={project.description[language]}
                            technologies={project.technologies}
                            liveLink={project.links?.live}
                        />))
                }
            </div>

            <h3 className={classes.h2}>{t("repoavailable")}</h3>

        </section>
    );
};

export default Projects;