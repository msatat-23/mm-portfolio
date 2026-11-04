import classes from "./projectDetails.module.css";

const ProjectOverview = ({ problem, role, text }) => {


    if (!problem) return null;

    return (
        <section className={classes.section} aria-labelledby="project-overview-title">

            <div className={classes.sectionHeading}>
                <p className={classes.sectionKicker}>{text.projectDetails}</p>
                <h2 id="project-overview-title">{text.projectOverview}</h2>
            </div>

            <div className={classes.overviewGrid}>

                <div className={classes.overviewCard}>
                    <h3>{text.projectGoal}</h3>
                    <p>{problem}</p>
                </div>

                <div className={classes.overviewCard}>
                    <h3>{text.role}</h3>
                    <p>{role || text.fullstackEngineer}</p>
                </div>

            </div>

        </section>
    );
};

export default ProjectOverview;
