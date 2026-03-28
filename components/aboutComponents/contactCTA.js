"use client";
import classes from "./contactCTA.module.css";
import AboutSectionCard from "../ui/aboutSectionCard";
import { useTranslation } from "react-i18next";


const ContactCTA = () => {

    const { t } = useTranslation();

    return <AboutSectionCard>
        <h1>
            {t("contactcta")}
        </h1>
        <p>
            {t("contactctadesc")}
        </p>
        <ul className={classes.ul}>
            <li style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
                {t("phonecombo")}:
                {" "}
                <span dir="ltr"
                    style={{
                        fontWeight: "900",
                        display: "block"
                    }}>
                    +963 940 349 764
                </span>
            </li>
            <li>
                {t("email")}:
                {" "}
                <a className={classes.a}
                    href="mailto:muhammad23.2026@gmail.com"
                    target="_blank">
                    muhammad23.2026@gmail.com
                </a>
            </li>
            <li>
                {t("linkedin")}:
                {" "}
                <a className={classes.a}
                    href="https://www.linkedin.com/in/muhammad-msatat"
                    target="_blank">
                    https://linkedin.com/in/muhammad-msatat
                </a>
            </li>
            <li>
                {t("github")}:
                {" "}
                <a className={classes.a}
                    href="https://github.com/msatat-23"
                    target="_blank">
                    https://github.com/msatat-23
                </a>
            </li>
            <li>
                <a className={classes.a}
                    href="/pdf/Muhammad_msatat_CV.pdf"
                    download="Muhammad_Msatat_CV.pdf">
                    {t("downloadcv")}
                </a>
            </li>
        </ul>
    </AboutSectionCard>

};
export default ContactCTA;