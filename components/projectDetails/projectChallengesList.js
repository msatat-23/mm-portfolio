import classes from "./projectDetails.module.css";

const ProjectChallengesList = ({ challenges, text }) => {


    if (!Array.isArray(challenges) || challenges.length === 0) return null;



    return (
        <section className={classes.section} aria-labelledby="project-challenges-title">

            <div className={classes.sectionHeading}>
                <p className={classes.sectionKicker}>{text.projectDetails}</p>
                <h2 id="project-challenges-title">{text.technicalChallenges}</h2>
            </div>

            <ul className={classes.challengeList}>
                {
                    challenges.map((challenge, index) => (
                        <li key={challenge}>
                            <span className={classes.challengeNumber}>{String(index + 1).padStart(2, "0")}</span>
                            <p>{challenge}</p>
                        </li>))
                }
            </ul>

        </section>
    );
};

export default ProjectChallengesList;
