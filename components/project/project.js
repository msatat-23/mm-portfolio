"use client";

import Image from "next/image";
import NextLink from "next/link";
import { Link } from "@/i18n/navigation";
import classes from "./project.module.css";
import { useTranslations } from "next-intl";
import { LivePreviewIcon } from "@/icons/livePreview";
import { ViewDetailsIcon } from "@/icons/viewDetails";
import useRevealOnScroll from "@/hooks/useRevealOnScroll";

const MAX_VISIBLE_TECH = 3;

const Project = (
    {
        id,
        index = 0,
        image,
        title,
        description,
        technologies = [],
        liveLink,
        // Optional per-project image tuning (can be set later from projects.json):
        // imageFit: "cover" | "contain"
        // imagePosition: any CSS object-position, e.g. "top", "center", "50% 20%"
        imageFit = "cover",
        imagePosition = "top center",
    }) => {

    const t = useTranslations();

    // each card reveals itself when IT scrolls into view
    const { ref: revealRef, hasEntered } = useRevealOnScroll({
        threshold: 0.15,
        rootMargin: "0px 0px -6% 0px",
        once: true,
    });

    // mouse-follow spotlight + subtle 3D tilt (desktop mouse only, via CSS vars)
    const handlePointerMove = (e) => {
        if (e.pointerType !== "mouse") return;
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
        el.style.setProperty("--rx", `${((0.5 - y) * 7).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${((x - 0.5) * 7).toFixed(2)}deg`);
    };

    const handlePointerLeave = (e) => {
        const el = e.currentTarget;
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
    };

    const visibleTech = technologies.slice(0, MAX_VISIBLE_TECH);
    const hiddenTechCount = technologies.length - visibleTech.length;

    return (
        <article
            ref={revealRef}
            className={`card ${classes.project} ${hasEntered ? classes.revealed : classes.pending}`}
            style={{ "--i": index }}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}>

            <span className={classes.spotlight} aria-hidden="true" />

            <div className={classes.media}>

                <div className={classes.frame}>
                    <Image
                        src={image}
                        className={classes.image}
                        style={{ objectFit: imageFit, objectPosition: imagePosition }}
                        alt={`${title} project preview`}
                        width={800}
                        height={500}
                        quality={90}
                        sizes="(min-width: 1440px) 380px, (min-width: 768px) 45vw, 100vw" />
                    <span className={classes.shade} aria-hidden="true" />
                </div>

                <span className={classes.index} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                </span>

            </div>

            <div className={classes.cardContent}>

                <div className={classes.projectInfo}>
                    <h3 className={classes.h1}>{title}</h3>
                    <p className={classes.desc}>{description}</p>
                </div>

                {
                    visibleTech.length > 0 &&
                    <ul className={classes.tech} aria-label="Technologies">
                        {visibleTech.map((tech) => (
                            <li key={tech} className={classes.chip}>{tech}</li>))}
                        {hiddenTechCount > 0 &&
                            <li className={`${classes.chip} ${classes.chipMore}`}>
                                +{hiddenTechCount}
                            </li>}
                    </ul>
                }

                <div className={classes.links}>

                    <Link
                        className={`${classes.btn} ${classes.btnPrimary}`}
                        href={`/project-details/${id}`}>
                        <ViewDetailsIcon />
                        {t("viewDetails")}
                    </Link>

                    {
                        liveLink
                            ? <NextLink
                                className={`${classes.btn} ${classes.btnGhost}`}
                                href={liveLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open live preview for ${title}`}>
                                <LivePreviewIcon />
                                {t("livePreview")}
                            </NextLink>
                            : <span className={classes.unavailable}>
                                {t("livePreviewNotAvailable")}
                            </span>
                    }

                </div>

            </div>

        </article>
    );
};

export default Project;