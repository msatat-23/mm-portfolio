"use client";

import { useState } from "react";
import classes from "./contactSection.module.css";
import { useTranslation } from "react-i18next";
import useRevealOnScroll from "@/hooks/useRevealOnScroll";
import useActiveSectionObserver from "@/hooks/useActiveSectionObserver";
import mergeRefs from "@/utils/mergeRefs";
import WhatsappLink from "../btns/whatsappLink";
import Min3DBackground from "../3DBackground/min3DBackground";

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
            rootMargin: "-80px 0px -20% 0px",
        });

    const combinedRef = mergeRefs(revealRef, activeRef);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [status, setStatus] = useState({
        loading: false,
        success: "",
        error: "",
    });

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setStatus({
            loading: true,
            success: "",
            error: "",
        });

        try {

            const response = await fetch("/api/contact",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to send message.");
            }

            setStatus({
                loading: false,
                success: t("messageSentSuccess"),
                error: "",
            });

            setFormData({
                name: "",
                email: "",
                message: "",
            });

        } catch (error) {

            setStatus({
                loading: false,
                success: "",
                error: error.message || t("messageSentError"),
            });

        }

    };

    return (
        <section
            id="contact"
            ref={combinedRef}
            className={`${classes.container} ${hasEntered ? classes.showContainerClass : ""}`}
            aria-labelledby="contact-form-title">

            <Min3DBackground />

            <div className={classes.header}>
                <h2 id="contact-form-title" className={classes.title}>
                    {t("contactMe")}
                </h2>
                <p className={classes.subtitle}>{t("contactSectionText")}</p>
            </div>

            <div className={classes.content}>

                <div className={`card ${classes.infoCard}`}>

                    <h3 className={classes.cardTitle}>
                        {t("directContact")}
                    </h3>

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
                            className={classes.input}
                            value={formData.name}
                            onChange={handleChange}
                            required />
                    </div>

                    <div className={classes.field}>
                        <label htmlFor="email">{t("email")}</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder={t("yourEmail")}
                            className={classes.input}
                            value={formData.email}
                            onChange={handleChange}
                            required />
                    </div>

                    <div className={classes.field}>
                        <label htmlFor="message">{t("message")}</label>
                        <textarea
                            id="message"
                            name="message"
                            rows="6"
                            placeholder={t("yourMessage")}
                            className={classes.textarea}
                            value={formData.message}
                            onChange={handleChange}
                            required />
                    </div>

                    <button type="submit" className={classes.submitBtn} disabled={status.loading}>
                        {
                            status.loading
                                ? t("sendingMessage")
                                : t("sendMessage")
                        }
                    </button>

                    {
                        status.success &&
                        <p className={classes.successMessage}>
                            {status.success}
                        </p>
                    }
                    {
                        status.error &&
                        <p className={classes.errorMessage}>
                            {status.error}
                        </p>
                    }

                </form>

            </div>

        </section>
    );
};

export default ContactSection;