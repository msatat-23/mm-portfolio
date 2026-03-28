"use client";
import { useTranslation } from "react-i18next";
import AboutSectionCard from "../ui/aboutSectionCard";




const WhatIBuild = () => {

    const { t } = useTranslation();

    return <AboutSectionCard>
        <h1>
            {t("ibuild")}
        </h1>
        <p>
            {t("ibuilddesc")}
        </p>
    </AboutSectionCard>
};
export default WhatIBuild;