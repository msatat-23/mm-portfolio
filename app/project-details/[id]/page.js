import { notFound } from "next/navigation";
import projectData from "@/data/projects.json";
import ProjectDetails from "@/components/projectDetails/projectDetails";
import classes from "./page.module.css";

const ProjectDetailsPage = async ({ params }) => {
    const { id } = await params;
    const project = projectData.find((item) => item.id === id);

    if (!project) {
        notFound();
    }

    return (
        <main className={classes.page}>
            <ProjectDetails project={project} />
        </main>
    );
};

export default ProjectDetailsPage;
