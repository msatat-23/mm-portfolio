import classes from "./projectDetails.module.css";

const ProjectTechnologyList = ({ technologies, text }) => {


    if (!Array.isArray(technologies) || technologies.length === 0) return null;



    return (
        <section className={classes.section} aria-labelledby="project-technologies-title">

            <div className={classes.sectionHeading}>
                <p className={classes.sectionKicker}>{text.projectDetails}</p>
                <h2 id="project-technologies-title">{text.technologies}</h2>
            </div>

            <ul className={classes.technologyList}>
                {
                    technologies.map((technology) => (
                        <li key={technology}>{technology}</li>))
                }
            </ul>

        </section>
    );
};

export default ProjectTechnologyList;
