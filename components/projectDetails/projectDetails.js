"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import Min3DBackground from "@/components/3DBackground/min3DBackground";
import ProjectDetailsHero from "./projectDetailsHero";
import ProjectOverview from "./projectOverview";
import ProjectFeatureList from "./projectFeatureList";
import ProjectTechnologyList from "./projectTechnologyList";
import ProjectChallengesList from "./projectChallengesList";
import ProjectGallery from "./projectGallery";
import ImageLightbox from "./imageLightbox";
import ProjectDetailsCTA from "./projectDetailsCTA";
import useProjectDetailsText from "../../hooks/useProjectDetailsText";
import classes from "./projectDetails.module.css";


const ProjectDetails = ({ project }) => {

    const locale = useLocale();
    const text = useProjectDetailsText();
    const [viewerIndex, setViewerIndex] = useState(null);

    const { title, description, problem, features, challenges, role, images, links } = project;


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
                isRtl={locale === "ar"}
                onChange={setViewerIndex}
                onClose={() => setViewerIndex(null)} />

        </article>
    );
};

export default ProjectDetails;
