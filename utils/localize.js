import projectData from "@/data/projects.json";
import experienceData from "@/data/experience.json";

// { en: "...", ar: "..." } -> the value for this locale (falls back to English)
export const pick = (value, locale) => {
    if (value == null) return value;
    if (typeof value !== "object" || Array.isArray(value)) return value;
    return value[locale] ?? value.en ?? "";
};

// Only the active language is sent to the browser.
export const getExperience = (locale) =>
    experienceData.map((job) => ({
        id: job.id,
        role: pick(job.role, locale),
        company: pick(job.company, locale),
        period: pick(job.period, locale),
        location: pick(job.location, locale),
        description: pick(job.description, locale),
        highlights: pick(job.highlights, locale) ?? [],
    }));

export const getProjectCards = (locale) =>
    projectData.map((project) => ({
        id: project.id,
        title: pick(project.title, locale),
        description: pick(project.description, locale),
        image: project.cardImage?.src ?? project.images[0],
        imageFit: project.cardImage?.fit,
        imagePosition: project.cardImage?.position,
        technologies: project.technologies,
        liveLink: project.links?.live,
    }));


// Full project, localized for the details page (only the active language is sent to the browser).
export const getProjectDetails = (project, locale) => ({
    id: project.id,
    title: pick(project.title, locale),
    description: pick(project.description, locale),
    problem: pick(project.problem, locale),
    role: pick(project.role, locale),
    features: pick(project.features, locale),
    challenges: pick(project.challenges, locale),
    images: Array.isArray(project.images) ? project.images : [],
    technologies: project.technologies ?? [],
    links: {
        github: project.links?.github || project.github || "",
        live: project.links?.live || project.live || "",
    },
});