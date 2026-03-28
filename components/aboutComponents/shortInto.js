"use client";
import AboutSectionCard from "../ui/aboutSectionCard";
import { useTranslation } from "react-i18next";




const ShortIntro = () => {

    const { t } = useTranslation();


    return <AboutSectionCard>
        <h1>
            {t("shortintro")}
        </h1>
        <p>
            {t("shortintrodesc")}
        </p>
    </AboutSectionCard>

};
export default ShortIntro;