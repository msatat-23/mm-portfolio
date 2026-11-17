
import { useTranslations } from "next-intl";

import AboutSectionCard from "../ui/aboutSectionCard";



const HowIWork = () => {

    const t = useTranslations();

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