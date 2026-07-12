"use client";

import classes from "./homeHeader.module.css";
import Image from "next/image";
import useRevealOnScroll from "@/hooks/useRevealOnScroll";
import useActiveSectionObserver from "@/hooks/useActiveSectionObserver";
import mergeRefs from "@/utils/mergeRefs";
import { Trans, useTranslation } from "react-i18next";

const HomeHeader = () => {
    const { i18n } = useTranslation();

    const { ref: revealRef, hasEntered } = useRevealOnScroll(
        {
            threshold: 0.35,
            once: true,
        });

    const { ref: activeRef } = useActiveSectionObserver("home",
        {
            threshold: 0.35,
            rootMargin: "-80px 0px -25% 0px",
        });

    const combinedRef = mergeRefs(revealRef, activeRef);

    return (
        <section
            key={i18n.language}
            className={`${classes.container} ${hasEntered ? classes.showContainerClass : ""}`}
            id="home"
            ref={combinedRef}>

            <div className={classes.background3d} aria-hidden="true">
                <div className={classes.ambientGlow} />
                <div className={classes.gridPlane} />
                <div className={classes.ringOne} />
                <div className={classes.ringTwo} />
                <div className={classes.panelOne} />
                <div className={classes.panelTwo} />
                <div className={classes.panelThree} />
                <div className={classes.lightBeam} />
            </div>

            <div className={classes.content}>
                <h1 className={classes.text}>
                    <Trans
                        i18nKey="herotext"
                        components={{ br: <br />, span: <span className={classes.name} /> }}
                    />
                </h1>
            </div>

            <Image
                src="/images/avatar.png"
                className={classes.image}
                alt="Muhammad Msatat avatar"
                width={300}
                height={300}
                priority />

        </section>
    );
};

export default HomeHeader;