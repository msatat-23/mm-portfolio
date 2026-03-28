"use client";

import { useTranslation } from "react-i18next";
import AboutSectionCard from "../ui/aboutSectionCard";



const HowIWork = () => {

    const { t } = useTranslation();

    return <AboutSectionCard>
        <h1>
            {t("howiwork")}
        </h1>
        <p>
            {t("howiworkdesc")}
        </p>
    </AboutSectionCard>

};
export default HowIWork;