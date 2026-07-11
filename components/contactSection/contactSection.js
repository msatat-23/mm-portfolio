"use client";

import classes from "./contactSection.module.css";
import { useTranslation } from "react-i18next";
import useRevealOnScroll from "@/hooks/useRevealOnScroll";
import WhatsappLink from "../btns/whatsappLink";
import mergeRefs from "@/utils/mergeRefs";
import useActiveSectionObserver from "@/hooks/useActiveSectionObserver";

const ContactSection = () => {

    const { t } = useTranslation();


    const { ref: revealRef, hasEntered } = useRevealOnScroll(
        {
            threshold: 0.35,
            once: true,
        });

    const { ref: activeRef } = useActiveSectionObserver("contact",
        {
            threshold: 0.1,
            rootMargin: "-80px 0px -25% 0px",
        });

    const combinedRef = mergeRefs(revealRef, activeRef);

    const handleSubmit = (e) => {
        e.preventDefault();
    };

    return (
        <section
            id="contact"
            ref={combinedRef}
            className={`${classes.container} ${hasEntered ? classes.showContainerClass : ""}`}
            aria-labelledby="contact-form-title" >

            <div className={classes.header}>
                <h2 id="contact-form-title" className={classes.title}>
                    {t("contactMe")}
                </h2>
                <p className={classes.subtitle}>
                    {t("contactSectionText")}
                </p>
            </div>

            <div className={classes.content}>

                <div className={`card ${classes.infoCard}`}>

                    <h3 className={classes.cardTitle}>{t("directContact")}</h3>

                    <div className={classes.quickLinks}>

                        <a href="mailto:muhammad23.2026@gmail.com" className={classes.quickLink}>
                            muhammad23.2026@gmail.com
                        </a>

                        <a href="tel:+963940349764" dir="ltr" className={classes.quickLink}>
                            +963 940 349 764
                        </a>

                        <WhatsappLink />

                    </div>

                </div>

                <form className={`card ${classes.form}`} onSubmit={handleSubmit}>

                    <div className={classes.field}>
                        <label htmlFor="name">{t("name")}</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            placeholder={t("yourName")}
                            className={classes.input} />
                    </div>

                    <div className={classes.field}>
                        <label htmlFor="email">{t("email")}</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder={t("yourEmail")}
                            className={classes.input} />
                    </div>

                    <div className={classes.field}>
                        <label htmlFor="message">{t("message")}</label>
                        <textarea
                            id="message"
                            name="message"
                            rows="6"
                            placeholder={t("yourMessage")}
                            className={classes.textarea} />
                    </div>

                    <button type="submit" className={classes.submitBtn}>
                        {t("sendMessage")}
                    </button>

                </form>

            </div>

        </section>
    );
};

export default ContactSection;