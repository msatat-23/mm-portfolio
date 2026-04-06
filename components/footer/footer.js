"use client"
import { Logo } from "@/icons/logo";
import classes from "./footer.module.css";
import Link from "next/link";
import Socials from "../navbar/socials";
import { useTranslation } from "react-i18next";
import useSectionObserver from "@/hooks/useSectionObserver";


const Footer = () => {

    const { ref, hasEntered } = useSectionObserver("contact");
    const { t } = useTranslation();



    return <footer className={`${classes.footer} ${hasEntered ? classes.showContainerClass : ""}`}
        id="footer"
        ref={ref}>
        <div className={classes.container}>
            <div className={classes.top}>
                <div className={classes.logo}>
                    <span className={classes.code}>
                        <Logo />
                    </span>
                </div>
                <div className={classes.contact}>
                    <span dir="ltr">+963 940 349 764</span>
                    <span>muhammad23.2026@gmail.com</span>
                </div>
                <div className={classes.social}>
                    <Socials />
                </div>
            </div>
            <div className={classes.divider} />
            <div className={classes.bottom}>
                <nav className={classes.nav}>
                    <Link href="/">
                        {t("home")}
                    </Link>
                    <Link href="/#techstack">
                        {t("techstack")}
                    </Link>
                    <Link href="/#projects">
                        {t("projects")}
                    </Link>
                    <Link href="#footer">
                        {t("contact")}
                    </Link>
                    <Link href="/about">
                        {t("about")}
                    </Link>
                </nav>
                <div className={classes.rights}>
                    <p>© 2026 Muhammad Msatat — Frontend Developer.</p>
                </div>
            </div>
        </div>
    </footer>
};
export default Footer;



