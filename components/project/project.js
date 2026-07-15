"use client";

import Image from "next/image";
import classes from "./project.module.css";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { LivePreviewIcon } from "@/icons/livePreview";
import { ViewDetailsIcon } from "@/icons/viewDetails";

const Project = (
    {
        id,
        image,
        title,
        description,
        liveLink
    }) => {

    const { t } = useTranslation();


    return (
        <article className={`card ${classes.project}`}>

            <Image
                src={image}
                className={classes.image}
                alt={`${title} project preview`}
                width={500}
                height={300} />

            <div className={classes.cardContent}>

                <div className={classes.projectInfo}>
                    <h3 className={classes.h1}>{title}</h3>
                    <p className={classes.desc}>{description}</p>
                </div>

                <div className={classes.links}>
                    {
                        liveLink
                            ? <Link
                                className={classes.linkContainer}
                                href={liveLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open live preview for ${title}`}>
                                <LivePreviewIcon />
                                {t("livePreview")}
                            </Link>
                            : <p className={classes.p}>{t("livePreviewNotAvailable")}</p>
                    }
                    {
                        <Link
                            className={classes.linkContainer}
                            href={`/project-details/${id}`}>
                            <ViewDetailsIcon />
                            {t("viewDetails")}
                        </Link>
                    }
                </div>

            </div>

        </article>
    );
};

export default Project;