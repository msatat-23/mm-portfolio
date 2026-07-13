"use client";

import Image from "next/image";
import classes from "./project.module.css";
import Link from "next/link";
import { useTranslation } from "react-i18next";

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
                                <Image
                                    src="/icons/livePreview.svg"
                                    alt=""
                                    width={20}
                                    height={20}
                                    aria-hidden="true" />
                                {t("livePreview")}
                            </Link>
                            : <p className={classes.p}>{t("livePreviewNotAvailable")}</p>
                    }
                    {
                        <Link
                            className={classes.linkContainer}
                            href={`/project-details/${id}`}>
                            <Image
                                src="/icons/viewDetails.svg"
                                alt=""
                                width={20}
                                height={20}
                                aria-hidden="true" />
                            {t("viewDetails")}
                        </Link>
                    }
                </div>

            </div>

        </article>
    );
};

export default Project;