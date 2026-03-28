"use client";
import classes from "./homeHeader.module.css";
import useSectionObserver from "@/hooks/useSectionObserver";
import { Trans, useTranslation } from "react-i18next";



const HomeHeader = () => {

    const { i18n } = useTranslation();
    const { ref, isVisible } = useSectionObserver("home");

    return (<div key={i18n.language}
        className={`${classes.container} ${isVisible ? classes.showContainerClass : ""}`}
        id="home"
        ref={ref}>
        <div className={classes.text}>
            <Trans
                i18nKey="herotext"
                components={{ br: <br />, span: <span className={classes.name} /> }} />
        </div>
        <img
            src="/images/avatar.png"
            className={classes.image}
        />
    </div>);
};
export default HomeHeader;