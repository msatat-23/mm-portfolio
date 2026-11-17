
import { useTranslations } from "next-intl";
import AboutSectionCard from "../ui/aboutSectionCard";




const WhatIBuild = () => {

    const t = useTranslations();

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