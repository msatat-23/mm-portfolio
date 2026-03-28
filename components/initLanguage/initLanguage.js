"use client";
import { useEffect } from "react";
import i18n from "../../utils/i18n";

const InitLanguage = () => {


    useEffect(() => {
        const savedLang = localStorage.getItem("lang");

        const initLang = async () => {
            if (savedLang) {
                await i18n.changeLanguage(savedLang);
            }
            if (savedLang === "ar") {
                const root = document.documentElement;
                root.setAttribute("dir", "rtl");
            }
        };

        initLang();
    }, []);

    return null;
};
export default InitLanguage;