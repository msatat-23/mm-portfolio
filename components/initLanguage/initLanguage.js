"use client";

import { useEffect } from "react";
import i18n from "../../utils/i18n";

const InitLanguage = () => {

    useEffect(() => {
        const applyDocumentLanguage = (lang) => {
            const root = document.documentElement;
            root.setAttribute("lang", lang);
            root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
        };

        const initLang = async () => {
            const savedLang = localStorage.getItem("lang") || "en";
            await i18n.changeLanguage(savedLang);
            applyDocumentLanguage(savedLang);
        };

        initLang();

        const handleLanguageChange = (lang) => {
            applyDocumentLanguage(lang);
        };

        i18n.on("languageChanged", handleLanguageChange);

        return () => {
            i18n.off("languageChanged", handleLanguageChange);
        };

    }, []);

    return null;
};

export default InitLanguage;