"use client";

import classes from "./experience.module.css";
import { useTranslation } from "react-i18next";
import experienceData from "../../data/experience.json";
import useRevealOnScroll from "@/hooks/useRevealOnScroll";
import useActiveSectionObserver from "@/hooks/useActiveSectionObserver";
import mergeRefs from "@/utils/mergeRefs";
import Min3DBackground from "../3DBackground/min3DBackground";

const Experience = () => {

    const { t, i18n } = useTranslation();

    const { ref: revealRef, hasEntered } = useRevealOnScroll(
        {
            threshold: 0.35,
            once: true,
        });

    const { ref: activeRef } = useActiveSectionObserver("experience",
        {
            threshold: 0.35,
            rootMargin: "-80px 0px -25% 0px",
        });

    const combinedRef = mergeRefs(revealRef, activeRef);

    const language = i18n.language;

    return (
        <section
            className={`${classes.container} ${hasEntered ? classes.showContainerClass : ""}`}
            id="experience"
            ref={combinedRef}
            aria-labelledby="experience-title">

            <Min3DBackground />

            <div className={classes.header}>
                <h2
                    className={classes.title}
                    id="experience-title">
                    {t("experience")}
                </h2>
                <p className={classes.overview}>{t("experienceOverview")}</p>
            </div>

            <div className={classes.jobs}>
                {
                    experienceData.map((job) => (
                        <article
                            key={job.id}
                            className={`card ${classes.job}`}>

                            <div className={classes.top}>
                                <div className={classes.titles}>
                                    <h3 className={classes.h1}>{job.role[language]}</h3>
                                    <p className={classes.company}>{job.company[language]}</p>
                                </div>
                                <div className={classes.meta}>
                                    <span className={classes.period}>{job.period[language]}</span>
                                    <span className={classes.location}>{job.location[language]}</span>
                                </div>
                            </div>

                            {
                                job.description[language] &&
                                <p className={classes.desc}>{job.description[language]}</p>
                            }

                            <ul className={classes.highlights}>
                                {
                                    job.highlights[language].map((highlight) => (
                                        <li key={highlight}>{highlight}</li>))
                                }
                            </ul>

                        </article>))
                }
            </div>

        </section>
    );
};

export default Experience;