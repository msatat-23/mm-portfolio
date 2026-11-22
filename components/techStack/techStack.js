"use client";

import classes from "./techStack.module.css";
import {
    // Core Languages
    TypeScriptIcon,
    JavaScriptIcon,
    HtmlIcon,
    CssIcon,
    // Frontend Frameworks & Libraries
    ReactIcon,
    NextJSIcon,
    TailWindIcon,
    // Backend Frameworks
    NodeJSIcon,
    NestJSIcon,
    ExpressIcon,
    // Databases & ORMs
    PostgreSQLIcon,
    PrismaIcon,
    RedisIcon,
    // APIs & Real-time
    RestAPIIcon,
    SocketIOIcon,
    SwaggerIcon,
    JWTIcon,
    // Payment & Cloud Services
    StripeIcon,
    PayPalIcon,
    FirebaseIcon,
    CloudinaryIcon,
    // State Management & Data Fetching
    ReduxIcon,
    ReactQueryIcon,
    // Testing
    JestIcon,
    VitestIcon,
    // DevOps & Tools
    GitIcon,
    GitHubIcon,
    VscodeIcon,
    PostmanIcon,
    DockerIcon,
} from "../../icons/techStack";
import { useTranslations } from "next-intl";
import useRevealOnScroll from "@/hooks/useRevealOnScroll";
import useActiveSectionObserver from "@/hooks/useActiveSectionObserver";
import mergeRefs from "@/utils/mergeRefs";
import ThreeDBackground from "../3DBackground/3DBackground";

const TechStack = () => {

    const t = useTranslations();

    const { ref: revealRef, hasEntered } = useRevealOnScroll(
        {
            threshold: 0.2,
            once: true,
        });

    const { ref: activeRef } = useActiveSectionObserver("techstack",
        {
            threshold: 0.2,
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
                {/* Core Languages */}
                <TypeScriptIcon />
                <JavaScriptIcon />
                <HtmlIcon />
                <CssIcon />

                {/* Frontend Frameworks & Libraries */}
                <ReactIcon />
                <NextJSIcon />
                <TailWindIcon />

                {/* Backend Frameworks */}
                <NodeJSIcon />
                <NestJSIcon />
                <ExpressIcon />

                {/* Databases & ORMs */}
                <PostgreSQLIcon />
                <PrismaIcon />
                <RedisIcon />

                {/* APIs & Real-time */}
                <RestAPIIcon />
                <SocketIOIcon />
                <SwaggerIcon />
                <JWTIcon />

                {/* Payment & Cloud Services */}
                <StripeIcon />
                <PayPalIcon />
                <FirebaseIcon />
                <CloudinaryIcon />

                {/* State Management & Data Fetching */}
                <ReduxIcon />
                <ReactQueryIcon />

                {/* Testing */}
                <JestIcon />
                <VitestIcon />

                {/* DevOps & Tools */}
                <DockerIcon />
                <GitIcon />
                <GitHubIcon />
                <VscodeIcon />
                <PostmanIcon />
            </div>

        </section>
    );
};

export default TechStack;