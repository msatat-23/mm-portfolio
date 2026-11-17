
import AboutSectionCard from "../ui/aboutSectionCard";
import { useTranslations } from "next-intl";



const MyJourney = () => {

    const t = useTranslations();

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