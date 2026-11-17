import { useTranslations } from "next-intl";

// Builds the same `text` object the project details components already expect,
// from the "projectDetails" block of messages/en.json and messages/ar.json.
const useProjectDetailsText = () => {

    const t = useTranslations("projectDetails");

    return {
        backToProjects: t("backToProjects"),
        caseStudy: t("caseStudy"),
        projectDetails: t("projectDetails"),
        projectOverview: t("projectOverview"),
        projectGoal: t("projectGoal"),
        role: t("role"),
        fullstackEngineer: t("fullstackEngineer"),
        keyFeatures: t("keyFeatures"),
        technologies: t("technologies"),
        technicalChallenges: t("technicalChallenges"),
        projectGallery: t("projectGallery"),
        liveDemo: t("liveDemo"),
        sourceCode: t("sourceCode"),
        nextStep: t("nextStep"),
        exploreProject: t("exploreProject"),
        exploreProjectDescription: t("exploreProjectDescription"),
        letsWorkTogether: t("letsWorkTogether"),
        contactDescription: t("contactDescription"),
        contactMe: t("contactMe"),
        imageViewer: t("imageViewer"),
        closeViewer: t("closeViewer"),
        previousImage: t("previousImage"),
        nextImage: t("nextImage"),
        thumbnails: t("thumbnails"),
        imageAlt: (title, number) => t("imageAlt", { title, number }),
        openImage: (number, total) => t("openImage", { number, total }),
        goToImage: (number) => t("goToImage", { number }),
        imageCounter: (number, total) => t("imageCounter", { number, total }),
    };
};

export default useProjectDetailsText;