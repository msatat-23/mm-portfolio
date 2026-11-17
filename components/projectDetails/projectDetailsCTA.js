import { Link } from "@/i18n/navigation";
import ProjectLinkButtons from "./projectLinkButtons";
import classes from "./projectDetails.module.css";

const ProjectDetailsCTA = ({ links, text, title }) => {


    const hasProjectLink = Boolean(links.live || links.github);

    return (
        <section className={classes.cta} aria-labelledby="project-cta-title">

            <div>
                <p className={classes.sectionKicker}>{text.nextStep}</p>
                <h2 id="project-cta-title">
                    {
                        hasProjectLink
                            ? text.exploreProject
                            : text.letsWorkTogether
                    }
                </h2>
                <p>
                    {
                        hasProjectLink
                            ? text.exploreProjectDescription
                            : text.contactDescription
                    }
                </p>
            </div>

            {
                hasProjectLink
                    ? <ProjectLinkButtons links={links} text={text} title={title} />
                    : <Link className={`${classes.button} ${classes.primaryButton}`} href="/#contact">
                        {text.contactMe}
                    </Link>
            }

        </section>
    );
};

export default ProjectDetailsCTA;
