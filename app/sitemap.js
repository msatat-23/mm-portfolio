import projectData from "@/data/projects.json";

export default function sitemap() {
    const baseUrl = "https://muhammad-msatat.netlify.app";

    const projectPages = projectData.map((project) => ({
        url: `${baseUrl}/project-details/${project.id}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
    }));

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 1,
        },
        {
            url: `${baseUrl}/about`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.8,
        },
        ...projectPages,
    ];
}