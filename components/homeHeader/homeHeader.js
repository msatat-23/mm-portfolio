"use client";

import classes from "./homeHeader.module.css";
import Image from "next/image";
import useRevealOnScroll from "@/hooks/useRevealOnScroll";
import useActiveSectionObserver from "@/hooks/useActiveSectionObserver";
import mergeRefs from "@/utils/mergeRefs";
import { Trans, useTranslation } from "react-i18next";
import ThreeDBackground from "../3DBackground/3DBackground";
import { useEffect, useState } from "react";

const nameColors = [
    "#334155",
    "#334258",
    "#33445d",
    "#334763",
    "#344969",
    "#344c70",
    "#354f77",
    "#35527e",
    "#365586",
    "#36588e",
    "#375b96",
    "#375e9e",
    "#3861a5",
    "#3963ab",
    "#3b5ca8",
];

const HomeHeader = () => {


    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const { t, i18n } = useTranslation();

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


    return (
        <section
            key={i18n.language}
            className={`${classes.container} ${hasEntered ? classes.showContainerClass : ""}`}
            id="home"
            ref={combinedRef}>

            <ThreeDBackground />

            <div className={classes.content}>
                <div className={classes.text}>
                    {t("heroHi")}
                    <div className={classes.name}>
                        {
                            mounted &&
                            (
                                i18n.language === "en"
                                    ? [...name].map((char, index) =>
                                        <span key={index} className={classes.enspan} style={{ "--i": `${index * 100}ms`, color: nameColors[index] }}>
                                            {char === " " ? "\u00A0" : char}
                                        </span>)
                                    : <span className={classes.arabicName}>
                                        {
                                            words.map((word, index) =>
                                                <span key={index} className={classes.arspan} style={{ color: "#3b5ca8", "--i": `${(index + 1) * 250}ms` }}>
                                                    {word}
                                                    {index !== words.length - 1 && "\u00A0"}
                                                </span>)
                                        }
                                    </span>
                            )
                        }
                    </div>
                    <Trans
                        i18nKey="herotext"
                        components={{ br: <br />, div: <div className={classes.name} />, span: <span /> }} />
                </div>
            </div>

            <Image
                src="/images/avatar.webp"
                className={classes.image}
                alt="Muhammad Msatat avatar"
                width={300}
                height={300}
                priority />

        </section>
    );
};

export default HomeHeader;