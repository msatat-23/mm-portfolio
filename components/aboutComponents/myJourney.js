"use client";
import AboutSectionCard from "../ui/aboutSectionCard";
import { useTranslation } from "react-i18next";



const MyJourney = () => {

    const { t } = useTranslation();

    return <AboutSectionCard>
        <h1>
            {t("myjourney")}
        </h1>
        <p>
            {t("myjourneydesc")}
        </p>
    </AboutSectionCard>
};
export default MyJourney;