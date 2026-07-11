"use client";

import { Logo } from "@/icons/logo";
import classes from "./footer.module.css";
import Link from "next/link";
import Socials from "../navbar/socials";
import { useTranslation } from "react-i18next";
import useRevealOnScroll from "@/hooks/useRevealOnScroll";
import useActiveSectionObserver from "@/hooks/useActiveSectionObserver";
import mergeRefs from "@/utils/mergeRefs";

const Footer = () => {

    const { t } = useTranslation();

    const { ref: revealRef, hasEntered } = useRevealOnScroll(
        {
            threshold: 0.35,
            once: true,
        });

    const { ref: activeRef } = useActiveSectionObserver("contact",
        {
            threshold: 0.1,
            rootMargin: "-80px 0px -20% 0px",
        });

    const combinedRef = mergeRefs(revealRef, activeRef);

    return (
        <footer
            className={`${classes.footer} ${hasEntered ? classes.showContainerClass : ""}`}
            id="contact"
            ref={combinedRef}>

            <div className={classes.container}>

                <div className={classes.top}>

                    <div className={classes.logo}>
                        <span className={classes.code}>
                            <Logo />
                        </span>
                    </div>

                    <div className={classes.contact}>
                        <a href="tel:+963940349764" dir="ltr">
                            +963 940 349 764
                        </a>
                        <a href="mailto:muhammad23.2026@gmail.com">
                            muhammad23.2026@gmail.com
                        </a>
                    </div>

                    <div className={classes.social}>
                        <Socials />
                    </div>

                </div>

                <div className={classes.divider} />

                <div className={classes.bottom}>

                    <nav className={classes.nav} aria-label="Footer navigation">
                        <Link href="/#home">{t("home")}</Link>
                        <Link href="/#techstack">{t("techstack")}</Link>
                        <Link href="/#projects">{t("projects")}</Link>
                        <Link href="/#contact">{t("contact")}</Link>
                        <Link href="/about">{t("about")}</Link>
                    </nav>

                    <div className={classes.rights}>
                        <p>© 2026 Muhammad Msatat — Frontend Developer.</p>
                    </div>

                </div>

            </div>

        </footer>
    );
};

export default Footer;