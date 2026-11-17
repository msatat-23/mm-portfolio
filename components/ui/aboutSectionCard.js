import classes from "./aboutSectionCard.module.css";
import { useLocale } from "next-intl";


const AboutSectionCard = ({ children }) => {

    const locale = useLocale();

    const isRtl = locale === "ar";

    return <div className={`${classes.card} ${isRtl ? classes.leftPad : classes.rightPad}`}>
        {children}
    </div>
};
export default AboutSectionCard;