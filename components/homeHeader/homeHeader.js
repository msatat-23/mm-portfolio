"use client";

import classes from "./homeHeader.module.css";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import useRevealOnScroll from "@/hooks/useRevealOnScroll";
import useActiveSectionObserver from "@/hooks/useActiveSectionObserver";
import mergeRefs from "@/utils/mergeRefs";
import { useTranslations, useLocale } from "next-intl";
import ThreeDBackground from "../3DBackground/3DBackground";
import { Fragment, useEffect, useState } from "react";

const floatingTech = ["Next.js", "NestJS", "PostgreSQL"];

const HomeHeader = () => {

    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const t = useTranslations();
    const locale = useLocale();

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

    const name = t("heroName");
    const words = name.split(" ");
    const letters = [...name];
    const isEnglish = locale === "en";

    return (
        <section
            key={locale}
            className={`${classes.container} ${hasEntered ? classes.showContainerClass : ""}`}
            id="home"
            ref={combinedRef}>

            <ThreeDBackground />

            <div className={classes.layout}>

                <div className={classes.content}>

                    <p className={`${classes.hi} ${classes.fx}`} style={{ "--d": "0ms" }}>
                        {t("heroHi")}
                    </p>

                    <h1 className={classes.name} aria-label={name}>
                        <span className={classes.srOnly}>{name}</span>
                        {
                            mounted &&
                            (
                                isEnglish
                                    ? words.map((word, wordIndex) => {
                                        // global letter offset so the colour gradient + delay run across the whole name
                                        const offset = words.slice(0, wordIndex).join(" ").length + (wordIndex > 0 ? 1 : 0);
                                        return (
                                            <Fragment key={wordIndex}>
                                                {wordIndex > 0 && " "}
                                                <span className={classes.word} aria-hidden="true">
                                                    {[...word].map((char, charIndex) => {
                                                        const index = offset + charIndex;
                                                        return (
                                                            <span
                                                                key={charIndex}
                                                                className={classes.enspan}
                                                                style={{
                                                                    "--i": `${index * 70}ms`,
                                                                    "--p": letters.length > 1 ? index / (letters.length - 1) : 0,
                                                                }}>
                                                                {char}
                                                            </span>);
                                                    })}
                                                </span>
                                            </Fragment>);
                                    })
                                    : words.map((word, index) =>
                                        <span
                                            key={index}
                                            aria-hidden="true"
                                            className={classes.arspan}
                                            style={{
                                                "--i": `${(index + 1) * 250}ms`,
                                                "--p": words.length > 1 ? index / (words.length - 1) : 0,
                                            }}>
                                            {word}
                                            {index !== words.length - 1 && "\u00A0"}
                                        </span>)
                            )
                        }
                    </h1>

                    <p className={`${classes.role} ${classes.fx}`} style={{ "--d": "900ms" }}>
                        {t("heroRole")}
                    </p>

                    <p className={`${classes.desc} ${classes.fx}`} style={{ "--d": "1050ms" }}>
                        {t("heroDesc")}
                    </p>

                    <div className={`${classes.actions} ${classes.fx}`} style={{ "--d": "1200ms" }}>

                        <Link href="/#projects" className={`${classes.btn} ${classes.btnPrimary}`}>
                            {t("heroViewWork")}
                            <svg className={classes.arrow} width="18" height="18" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M12 5v14" />
                                <path d="m19 12-7 7-7-7" />
                            </svg>
                        </Link>

                        <a href="/pdf/MUHAMMAD_MSATAT_CV.pdf" download className={`${classes.btn} ${classes.btnGhost}`}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <path d="m7 10 5 5 5-5" />
                                <path d="M12 15V3" />
                            </svg>
                            {t("downloadcv")}
                        </a>

                        <Link href="/#contact" className={classes.textLink}>
                            {t("contactMe")}
                        </Link>

                    </div>

                </div>

                <div className={`${classes.visual} ${classes.fx}`} style={{ "--d": "300ms" }}>

                    <div className={classes.glow} aria-hidden="true" />

                    <div className={classes.avatarFloat}>
                        <div className={classes.ring} aria-hidden="true" />
                        <Image
                            src="/images/avatar.webp"
                            className={classes.image}
                            alt="Muhammad Msatat avatar"
                            width={300}
                            height={300}
                            priority />
                    </div>

                    {
                        floatingTech.map((tech, index) => (
                            <span
                                key={tech}
                                className={`${classes.chip} ${classes[`chip${index + 1}`]}`}
                                aria-hidden="true">
                                {tech}
                            </span>))
                    }

                </div>

            </div>

            <Link href="/#techstack" className={`${classes.scrollHint} ${classes.fx}`} style={{ "--d": "1500ms" }} aria-label="Scroll down">
                <span className={classes.scrollDot} />
            </Link>

        </section>
    );
};

export default HomeHeader;
