"use client";

import classes from "./projects.module.css";
import { useTranslations } from "next-intl";
import Project from "../project/project";
import useRevealOnScroll from "@/hooks/useRevealOnScroll";
import useActiveSectionObserver from "@/hooks/useActiveSectionObserver";
import mergeRefs from "@/utils/mergeRefs";
import Min3DBackground from "../3DBackground/min3DBackground";

const Projects = ({ projects }) => {

    const t = useTranslations();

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
                    projects.map((project, index) => (
                        <Project
                            key={project.id}
                            id={project.id}
                            index={index}
                            image={project.image}
                            imageFit={project.imageFit}
                            imagePosition={project.imagePosition}
                            title={project.title}
                            description={project.description}
                            technologies={project.technologies}
                            liveLink={project.liveLink}
                        />))
                }
            </div>

            <h3 className={classes.h2}>{t("repoavailable")}</h3>

        </section>
    );
};

export default Projects;