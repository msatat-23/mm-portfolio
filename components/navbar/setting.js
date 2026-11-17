"use client";
import { useEffect, useRef } from "react";
import classes from "./settings.module.css";
import { motion, AnimatePresence } from "motion/react";
import { DarkIcon, LightIcon } from "@/icons/themes";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";



const Settings = ({ open, setOpen }) => {

    const ref = useRef(null);
    const t = useTranslations();
    const language = useLocale();
    const router = useRouter();
    const pathname = usePathname();

    const isRtl = language === "ar";

    useEffect(() => {
        const handler = (e) => {
            if (!ref.current?.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);


    const changeLanguage = (lang) => {
        if (lang === language) return;
        router.replace(pathname, { locale: lang, scroll: false });
    };

    return <AnimatePresence>
        {
            open &&
            <motion.div
                className={`${classes.dropdown} ${isRtl ? classes.left : classes.right}`}
                initial={{ y: -40 }}
                animate={{ y: 36, }}
                transition={{ duration: 0.3 }}
                exit={{ y: -50, opacity: 0 }}
                ref={ref}>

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

                        <button
                            className={`${language === "en" ? classes.lang : ""}`}
                            onClick={() => { changeLanguage("en") }}
                            aria-pressed={language === "en"}>
                            EN
                        </button>

                        <button className={`${language === "ar" ? classes.lang : ""}`}
                            onClick={() => { changeLanguage("ar") }}
                            aria-pressed={language === "ar"}>
                            AR
                        </button>

                    </div>

                </div>

            </motion.div>
        }
    </AnimatePresence>
};
export default Settings;