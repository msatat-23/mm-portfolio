"use client";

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
    PostgreSQLIcon,
    NestJSIcon,
    PrismaIcon,
    RedisIcon,
    ExpressIcon,
    StripeIcon,
    PayPalIcon,
    SocketIOIcon,
    FirebaseIcon,
    CloudinaryIcon,
    JWTIcon,
    SwaggerIcon,
    JestIcon,
    VitestIcon,
    ReduxIcon,
    ReactQueryIcon,
} from "../../icons/techStack";
import { useTranslation } from "react-i18next";
import useRevealOnScroll from "@/hooks/useRevealOnScroll";
import useActiveSectionObserver from "@/hooks/useActiveSectionObserver";
import mergeRefs from "@/utils/mergeRefs";
import ThreeDBackground from "../3DBackground/3DBackground";

const TechStack = () => {

    const { t } = useTranslation();

    const { ref: revealRef, hasEntered } = useRevealOnScroll(
        {
            threshold: 0.35,
            once: true,
        });

    const { ref: activeRef } = useActiveSectionObserver("techstack",
        {
            threshold: 0.35,
            rootMargin: "-80px 0px -25% 0px",
        });

    const combinedRef = mergeRefs(revealRef, activeRef);

    return (
        <section
            className={`${classes.container} ${hasEntered ? classes.showContainerClass : ""}`}
            id="techstack"
            ref={combinedRef}
            aria-labelledby="techstack-title">

            <ThreeDBackground />

            <div className={classes.header}>
                <h2
                    className={classes.title}
                    id="techstack-title">
                    {t("techstack")}
                </h2>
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
                <NestJSIcon />
                <PrismaIcon />
                <RedisIcon />
                <ExpressIcon />
                <StripeIcon />
                <PayPalIcon />
                <SocketIOIcon />
                <FirebaseIcon />
                <CloudinaryIcon />
                <JWTIcon />
                <SwaggerIcon />
                <JestIcon />
                <VitestIcon />
                <ReduxIcon />
                <ReactQueryIcon />
            </div>

        </section>
    );
};

export default TechStack;