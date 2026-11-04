import { notFound } from "next/navigation";
import projectData from "@/data/projects.json";
import ProjectDetails from "@/components/projectDetails/projectDetails";
import classes from "./page.module.css";

export function generateStaticParams() {
    return projectData.map((item) => ({ id: item.id }));
}

export async function generateMetadata({ params }) {
    const { id } = await params;
    const project = projectData.find((item) => item.id === id);

    if (!project) {
        return {};
    }

    return {
        title: project.title.en,
        description: project.description.en,
        alternates: {
            canonical: `/project-details/${id}`,
        },
        openGraph: {
            title: project.title.en,
            description: project.description.en,
            url: `/project-details/${id}`,
            type: "article",
            images: [
                {
                    url: "/images/og.jpg",
                    width: 1200,
                    height: 630,
                    alt: project.title.en,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: project.title.en,
            description: project.description.en,
            images: ["/images/og.jpg"],
        },
    };
}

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
