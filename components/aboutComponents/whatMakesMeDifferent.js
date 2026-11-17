

import { useTranslations } from "next-intl";
import AboutSectionCard from "../ui/aboutSectionCard";



const WhatMakesMeDifferent = () => {

    const t = useTranslations();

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