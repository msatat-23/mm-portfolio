"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import Min3DBackground from "@/components/3DBackground/min3DBackground";
import ProjectDetailsHero from "./projectDetailsHero";
import ProjectOverview from "./projectOverview";
import ProjectFeatureList from "./projectFeatureList";
import ProjectTechnologyList from "./projectTechnologyList";
import ProjectChallengesList from "./projectChallengesList";
import ProjectGallery from "./projectGallery";
import ImageLightbox from "./imageLightbox";
import ProjectDetailsCTA from "./projectDetailsCTA";
import { getProjectDetailsText } from "./projectDetailsText";
import classes from "./projectDetails.module.css";

const getLocalizedValue = (value, language) => {
    if (!value) return "";
    if (typeof value === "string") return value;

    return value[language] || value.en || "";
};

const ProjectDetails = ({ project }) => {


    const { i18n } = useTranslation();
    const [viewerIndex, setViewerIndex] = useState(null);
    const language = i18n.language?.startsWith("ar") ? "ar" : "en";
    const text = getProjectDetailsText(language);
    const links = {
        github: project.links?.github || project.github || "",
        live: project.links?.live || project.live || "",
    };


    const title = getLocalizedValue(project.title, language);
    const description = getLocalizedValue(project.description, language);
    const problem = getLocalizedValue(project.problem, language);
    const features = getLocalizedValue(project.features, language);
    const challenges = getLocalizedValue(project.challenges, language);
    const role = getLocalizedValue(project.role, language);
    const images = Array.isArray(project.images) ? project.images : [];


    return (
        <article className={classes.page}>

            <Min3DBackground />

            <div className={classes.content}>

                <Link className={classes.backLink} href="/#projects">
                    <span aria-hidden="true">←</span>
                    {text.backToProjects}
                </Link>

                <ProjectDetailsHero
                    title={title}
                    description={description}
                    image={project.images?.[0]}
                    technologies={project.technologies}
                    links={links}
                    text={text}
                    imageCount={images.length}
                    onImageClick={() => setViewerIndex(0)} />

                <div className={classes.sections}>
                    <ProjectOverview problem={problem} role={role} text={text} />
                    <ProjectFeatureList features={features} text={text} />
                    <ProjectTechnologyList technologies={project.technologies} text={text} />
                    <ProjectChallengesList challenges={challenges} text={text} />
                    <ProjectGallery images={project.images} title={title} text={text} onImageClick={setViewerIndex} />
                </div>

                <ProjectDetailsCTA links={links} text={text} title={title} />

            </div>

            <ImageLightbox
                images={images}
                index={viewerIndex}
                title={title}
                text={text}
                isRtl={language === "ar"}
                onChange={setViewerIndex}
                onClose={() => setViewerIndex(null)} />

        </article>
    );
};

export default ProjectDetails;
