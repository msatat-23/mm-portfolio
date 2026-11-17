"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

import classes from "./statusPage.module.css";
import ThreeDBackground from "../3DBackground/3DBackground";

/**
 * Shared layout for the 404 and error pages.
 *
 * variant="notFound"  -> big "4 ◯ 4" with "Back to home" + "View projects"
 * variant="error"     -> big "!" ring with "Try again" + "Back to home"
 */
const StatusPage = ({ variant = "notFound", onRetry, digest }) => {

    const t = useTranslations();

    const isError = variant === "error";

    return (
        <section className={classes.container} aria-labelledby="status-title">

            <ThreeDBackground />

            <div className={classes.content}>

                <div className={`${classes.code} ${classes.fx}`} style={{ "--d": "0ms" }} aria-hidden="true">
                    {
                        isError
                            ? <span className={classes.ring}><span className={classes.mark}>!</span></span>
                            : <>
                                <span className={classes.digit}>4</span>
                                <span className={classes.ring}><span className={classes.dot} /></span>
                                <span className={classes.digit}>4</span>
                            </>
                    }
                </div>

                <h1 id="status-title" className={`${classes.title} ${classes.fx}`} style={{ "--d": "150ms" }}>
                    {isError ? t("errorTitle") : t("notFoundTitle")}
                </h1>

                <p className={`${classes.text} ${classes.fx}`} style={{ "--d": "250ms" }}>
                    {isError ? t("errorText") : t("notFoundText")}
                </p>

                <div className={`${classes.actions} ${classes.fx}`} style={{ "--d": "350ms" }}>

                    {
                        isError
                            ? <button type="button" className={`${classes.btn} ${classes.btnPrimary}`} onClick={onRetry}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M21 12a9 9 0 1 1-3-6.7" />
                                    <path d="M21 3v6h-6" />
                                </svg>
                                {t("tryAgain")}
                            </button>
                            : <Link href="/" className={`${classes.btn} ${classes.btnPrimary}`}>
                                <svg className={classes.flip} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M19 12H5" />
                                    <path d="m12 19-7-7 7-7" />
                                </svg>
                                {t("backHome")}
                            </Link>
                    }

                    {
                        isError
                            ? <Link href="/" className={`${classes.btn} ${classes.btnGhost}`}>
                                {t("backHome")}
                            </Link>
                            : <Link href="/#projects" className={`${classes.btn} ${classes.btnGhost}`}>
                                {t("viewProjects")}
                            </Link>
                    }

                </div>

                {
                    isError && digest &&
                    <p className={`${classes.digest} ${classes.fx}`} style={{ "--d": "450ms" }} dir="ltr">
                        {t("errorId")}: {digest}
                    </p>
                }

            </div>

        </section>
    );
};

export default StatusPage;