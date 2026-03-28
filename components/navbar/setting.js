"use client";
import { useEffect, useRef } from "react";
import classes from "./settings.module.css";
import { motion, AnimatePresence } from "motion/react";
import { DarkIcon, LightIcon } from "@/icons/themes";
import { useTranslation } from "react-i18next";



const Settings = ({ open, setOpen }) => {

    const ref = useRef(null);
    const { t, i18n } = useTranslation();

    const isRtl = i18n.language === "ar";
    const language = i18n.language;

    useEffect(() => {
        const handler = (e) => {
            if (!ref.current?.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const changeLanguage = async (lang) => {
        localStorage.setItem("lang", lang);
        await i18n.changeLanguage(lang);

        const root = document.documentElement;

        if (lang === "ar") {
            root.setAttribute("dir", "rtl");
        }
        else {
            root.setAttribute("dir", "ltr");
        }
    };

    return <AnimatePresence>
        {
            open &&
            <motion.div
                className={`${classes.dropdown} ${isRtl ? classes.left : classes.right}
                `}
                initial={{ y: -40 }}
                animate={{ y: 36, }}
                transition={{ duration: 0.3 }}
                exit={{ y: -50, opacity: 0 }}
                ref={ref}
            >
                <div className={classes.section}>
                    <p className={classes.label}>{t("theme")}</p>
                    <div className={classes.options}>
                        <LightIcon />
                        <DarkIcon />
                    </div>
                </div>
                <div className={classes.section}>
                    <p className={classes.label}>{t("lang")}</p>
                    <div className={classes.langOptions}>
                        <button className={`${language === "en" ? classes.lang : ""}`}
                            onClick={() => { changeLanguage("en") }}>
                            EN
                        </button>
                        <button className={`${language === "ar" ? classes.lang : ""}`}
                            onClick={() => { changeLanguage("ar") }} >
                            AR
                        </button>
                    </div>
                </div>
            </motion.div>
        }
    </AnimatePresence>
};
export default Settings;