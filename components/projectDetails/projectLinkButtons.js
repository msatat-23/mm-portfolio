import classes from "./projectDetails.module.css";

const ProjectLinkButtons = ({ links, text, title }) => {

    if (!links.live && !links.github) return null;

    return (
        <div className={classes.actionLinks}>

            {
                links.live &&
                <a
                    className={`${classes.button} ${classes.primaryButton}`}
                    href={links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${text.liveDemo}: ${title}`}>
                    {text.liveDemo}
                    <span aria-hidden="true">↗</span>
                </a>
            }

            {
                links.github &&
                <a
                    className={`${classes.button} ${classes.secondaryButton}`}
                    href={links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${text.sourceCode}: ${title}`}>
                    {text.sourceCode}
                    <span aria-hidden="true">↗</span>
                </a>
            }
        </div>
    );
};

export default ProjectLinkButtons;
