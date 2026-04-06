"use client"
import classes from "./techStack.module.css";
import {
    HtmlIcon,
    CssIcon,
    JavaScriptIcon,
    ReactIcon,
    NextJSIcon,
    NodeJSIcon,
    TypeScriptIcon,
    TailWindIcon,
    GitHubIcon,
    GitIcon,
    VscodeIcon,
    PostmanIcon,
    RestAPIIcon,
    PostgreSQLIcon
} from "../../icons/techStack";
import { useTranslation } from "react-i18next";
import useSectionObserver from "@/hooks/useSectionObserver";

const TechStack = () => {

    const { t } = useTranslation();
    const { ref, hasEntered } = useSectionObserver("techstack");


    return <div className={`${classes.container} ${hasEntered ? classes.showContainerClass : ""}`}
        id="techstack"
        ref={ref}>
        <div className={classes.header}>
            <h1 className={classes.title}>
                {t("techstack")}
            </h1>
            <p className={classes.overview}>
                {t("techstackOverview")}
            </p>
        </div>
        <div className={classes.techStackGrid}>
            <HtmlIcon />
            <CssIcon />
            <JavaScriptIcon />
            <ReactIcon />
            <NextJSIcon />
            <NodeJSIcon />
            <TypeScriptIcon />
            <TailWindIcon />
            <GitHubIcon />
            <GitIcon />
            <VscodeIcon />
            <PostmanIcon />
            <RestAPIIcon />
            <PostgreSQLIcon />
        </div>
    </div>
};
export default TechStack;