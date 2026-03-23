import classes from "./aboutSectionCard.module.css";
import { useTranslation } from "react-i18next";


const AboutSectionCard = ({ children }) => {

    const { i18n } = useTranslation();

    const isRtl = i18n.language === "ar";

    return <div className={`${classes.card} ${isRtl ? classes.leftPad : classes.rightPad}`}>
        {children}
    </div>
};
export default AboutSectionCard