"use client"
import classes from "./project.module.css";
import Link from "next/link";
import { useTranslation } from "react-i18next";

const Project = ({ image, title, description, liveLink }) => {

    const { t } = useTranslation();

    return <div className={`card ${classes.project}`}>
        <img src={image} className={classes.image} />
        <div className={classes.cardContent}>
            <div className={classes.projectInfo}>
                <h1 className={classes.h1}>
                    {title}
                </h1>
                <p className={classes.desc}>
                    {description}
                </p>
            </div>
            <div className={classes.links}>
                {
                    liveLink ?
                        <Link className={classes.linkContainer} href={liveLink} target="_blank">
                            <img src="/icons/livePreview.svg" />
                            {t("livePreview")}
                        </Link> :
                        <p className={classes.p}>
                            {t("livePreviewNotAvailable")}
                        </p>
                }
                {/* <Link className={classes.linkContainer} href="/">
                    {t("details")}
                </Link> */}
            </div>
        </div>
    </div>
};
export default Project;