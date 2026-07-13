import classes from "./page.module.css";



const ProjectDetails = async ({ params }) => {

    const { id } = await params;

    console.log(id)

    return <div className={classes.page}></div>;

};
export default ProjectDetails;