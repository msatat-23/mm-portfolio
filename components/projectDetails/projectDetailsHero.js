import Image from "next/image";
import ProjectLinkButtons from "./projectLinkButtons";
import classes from "./projectDetails.module.css";

const ProjectDetailsHero = (
    {
        title,
        description,
        image,
        technologies = [],
        links,
        text,
        imageCount = 0,
        onImageClick
    }) => {



    return (
        <header className={classes.hero}>

            <div className={classes.heroContent}>

                <p className={classes.eyebrow}>
                    {text.caseStudy}
                </p>
                <h1 className={classes.title}>
                    {title}
                </h1>

                {
                    description &&
                    <p className={classes.description}>
                        {description}
                    </p>
                }

                {
                    technologies.length > 0 &&
                    <ul className={classes.heroTechnologies} aria-label={text.technologies}>
                        {
                            technologies.slice(0, 5).map((technology) => (
                                <li key={technology}>{technology}</li>))
                        }
                    </ul>
                }

                <ProjectLinkButtons links={links} text={text} title={title} />

            </div>

            {
                image &&
                <div className={classes.heroImageWrapper}>
                    <Image
                        className={classes.heroImage}
                        src={image}
                        alt={text.imageAlt(title, 1)}
                        fill
                        priority
                        sizes="(min-width: 1024px) 44vw, 100vw" />
                    {
                        onImageClick &&
                        <button
                            type="button"
                            className={classes.imageButton}
                            onClick={onImageClick}
                            aria-haspopup="dialog"
                            aria-label={text.openImage(1, imageCount)}>
                            <span className={classes.expandIcon} aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
                                </svg>
                            </span>
                        </button>
                    }
                </div>
            }

        </header>
    );
};

export default ProjectDetailsHero;
