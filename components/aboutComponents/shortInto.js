
import AboutSectionCard from "../ui/aboutSectionCard";
import { useTranslations } from "next-intl";




const ShortIntro = () => {

    const t = useTranslations();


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