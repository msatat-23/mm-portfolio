"use client";

import classes from "./navbar.module.css";
import { Logo } from "@/icons/logo";
import { MenuIcon } from "@/icons/menu";
import Socials from "./socials";
import Settings from "./setting";
import { useEffect, useState } from "react";
import Link from "next/link";
import useIsMobile from "@/hooks/useIsMobile";
import { useTranslation } from "react-i18next";
import { useActiveSection } from "@/contexts/active-context/useActiveSection";
import "../../utils/i18n";

const Navbar = () => {

    const { active } = useActiveSection();
    const [showMenu, setShowMenu] = useState(false);
    const [open, setOpen] = useState(false);

    const { isMobile } = useIsMobile();
    const { t } = useTranslation();

    useEffect(() => {

        if (!isMobile) {
            setShowMenu(false);
        }

    }, [isMobile]);

    const closeMobileMenu = () => {
        setShowMenu(false);
    };

    const navClasses = [
        `${classes.link} ${active === "home" ? classes.active : ""}`,
        `${classes.link} ${active === "techstack" ? classes.active : ""}`,
        `${classes.link} ${active === "experience" ? classes.active : ""}`,
        `${classes.link} ${active === "projects" ? classes.active : ""}`,
        `${classes.link} ${active === "contact" ? classes.active : ""}`,
        `${classes.link} ${active === "about" ? classes.active : ""}`,
    ];

    return (
        <>

            <div className={classes.navbar}>

                <Logo />

                <div className={classes.rightWing}>

                    <button
                        type="button"
                        onClick={() => setShowMenu((prev) => !prev)}
                        aria-label={showMenu ? "Close menu" : "Open menu"}
                        aria-expanded={showMenu}
                        aria-controls="primary-navigation">
                        <MenuIcon />
                    </button>

                    <nav
                        className={`${classes.menu} ${showMenu ? classes.showMenu : ""}`}
                        id="primary-navigation"
                        aria-label="Primary navigation">

                        <Link href="/#home" className={navClasses[0]} onClick={closeMobileMenu}>
                            {t("home")}
                        </Link>

                        <Link href="/#techstack" className={navClasses[1]} onClick={closeMobileMenu}>
                            {t("techstack")}
                        </Link>

                        <Link href="/#experience" className={navClasses[2]} onClick={closeMobileMenu}>
                            {t("experience")}
                        </Link>

                        <Link href="/#projects" className={navClasses[3]} onClick={closeMobileMenu}>
                            {t("projects")}
                        </Link>

                        <Link href="/#contact" className={navClasses[4]} onClick={closeMobileMenu}>
                            {t("contact")}
                        </Link>

                        <Link href="/about" className={navClasses[5]} onClick={closeMobileMenu}>
                            {t("about")}
                        </Link>

                    </nav>

                    <Socials setOpen={setOpen} showSettings={true} />

                </div>

                <Settings open={open} setOpen={setOpen} />

            </div>

            {
                showMenu &&
                <div
                    className={classes.backdrop}
                    onClick={() => {
                        setShowMenu(false);
                    }} />
            }

        </>
    );
};

export default Navbar;