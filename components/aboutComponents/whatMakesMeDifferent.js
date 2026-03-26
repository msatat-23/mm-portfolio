"use client";

import { useTranslation } from "react-i18next";
import AboutSectionCard from "../ui/aboutSectionCard";



const WhatMakesMeDifferent = () => {

    const { t } = useTranslation();

    return <AboutSectionCard>
        <h1>
            {t("diff")}
        </h1>
        <p>
            {t("diffdesc")}
        </p>
    </AboutSectionCard>

};
export default WhatMakesMeDifferent;