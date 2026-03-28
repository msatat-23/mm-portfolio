"use client";
import classes from "./navbar.module.css";
import { Logo } from "@/icons/logo";
import { MenuIcon } from "@/icons/menu";
import Socials from "./socials";
import Settings from "./setting";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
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

    const pathname = usePathname();

    useEffect(() => {
        if (!isMobile) {
            setShowMenu(false);
        }
    }, [isMobile]);

    const navClasses = [
        `${classes.link} ${active === "home" ? classes.active : ""}`,
        `${classes.link} ${active === "techstack" ? classes.active : ""}`,
        `${classes.link} ${active === "projects" ? classes.active : ""}`,
        `${classes.link} ${active === "contact" && (pathname === "/" || pathname.startsWith("/#")) ? classes.active : ""}`,
        `${classes.link} ${active === "about" ? classes.active : ""}`,
    ];

    useEffect(() => {

        const links = document.querySelectorAll(`.${classes.link}`);

        const handleClick = (e) => {
            e.target.blur();
        };

        links.forEach((link) => link.addEventListener("click", handleClick));

        return () => {
            links.forEach((link) => link.removeEventListener("click", handleClick));
        };
    }, []);

    return <>
        <div className={classes.navbar}>
            <Logo />
            <div className={classes.rightWing}>
                <MenuIcon onClick={() => setShowMenu(prev => !prev)} />
                <div className={`${classes.menu} ${showMenu ? classes.showMenu : ""}`}>
                    <Link href="/#home" className={navClasses[0]}>
                        {t("home")}
                    </Link>
                    <Link href="/#techstack" className={navClasses[1]}>
                        {t("techstack")}
                    </Link>
                    <Link href="/#projects" className={navClasses[2]}>
                        {t("projects")}
                    </Link>
                    <Link href="#footer" className={navClasses[3]}>
                        {t("contact")}
                    </Link>
                    <Link href="/about" className={navClasses[4]}>
                        {t("about")}
                    </Link>
                </div>
                <Socials setOpen={setOpen} showSettings={true} />
            </div>
            <Settings open={open} setOpen={setOpen} />
        </div>
        {
            showMenu &&
            <div className={classes.backdrop}
                onClick={() => {
                    setShowMenu(false);
                }}
            />
        }
    </>
};
export default Navbar;

