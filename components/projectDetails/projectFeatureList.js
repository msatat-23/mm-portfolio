import classes from "./projectDetails.module.css";

const ProjectFeatureList = ({ features, text }) => {


    if (!Array.isArray(features) || features.length === 0) return null;

    return (
        <section className={classes.section} aria-labelledby="project-features-title">

            <div className={classes.sectionHeading}>
                <p className={classes.sectionKicker}>{text.projectDetails}</p>
                <h2 id="project-features-title">{text.keyFeatures}</h2>
            </div>

            <ul className={classes.featureList}>
                {
                    features.map((feature) => (
                        <li key={feature}>
                            <span aria-hidden="true">✓</span>
                            <p>{feature}</p>
                        </li>))
                }
            </ul>

        </section>
    );
};

export default ProjectFeatureList;
