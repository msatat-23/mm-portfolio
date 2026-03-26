"use client";
import classes from "./coreSkills.module.css";
import { useTranslation } from "react-i18next";
import AboutSectionCard from "../ui/aboutSectionCard";




const CoreSkills = () => {

    const { t } = useTranslation();

    return <AboutSectionCard>
        <h1>
            {t("coreskills")}
        </h1>
        <div className={classes.outer}>
            <div className={classes.inner}>
                <h2>
                    {t("skillfront")}
                </h2>
                <ul>
                    <li>React</li>
                    <li>Next.js</li>
                    <li>JavaScript (ES6+)</li>
                    <li>TypeScript</li>
                    <li>HTML5</li>
                    <li>CSS3</li>
                    <li>Tailwind CSS</li>
                </ul>
            </div>
            <div className={classes.inner}>
                <h2>
                    {t("skillreact")}
                </h2>
                <ul>
                    <li>React Query</li>
                    <li>React Hook Form</li>
                    <li>Redux Toolkit</li>
                    <li>Context API</li>
                    <li>Custom Hooks</li>
                    <li>React Portals</li>
                    <li>Component-Based Architecture</li>
                    <li>Reusable Component Design</li>
                    <li>REST API Integration</li>
                    <li>State Management Patterns</li>
                    <li>Data Fetching Strategies</li>
                    <li>Form Handling Patterns</li>
                    <li>Lazy Loading Components</li>
                    <li>Code Splitting Basics</li>
                    <li>Intersection Observer Integration</li>
                </ul>
            </div>
            <div className={classes.inner}>
                <h2>
                    {t("skillui")}
                </h2>
                <ul>
                    <li>Framer Motion</li>
                    <li>Dark / Light Mode Theming</li>
                    <li>Multilingual Interfaces (i18n)</li>
                    <li>Accessible UI Structure</li>
                    <li>Reusable Components</li>
                </ul>
            </div>
            <div className={classes.inner}>
                <h2>
                    {t("skilldev")}
                </h2>
                <ul>
                    <li>Clean Code Structure</li>
                    <li>Scalable Component Design</li>
                    <li>Performance Awareness</li>
                    <li>State Management Patterns</li>
                    <li>API Handling Best Practices</li>
                </ul>
            </div>
            <div className={classes.inner}>
                <h2>
                    {t("skilltools")}
                </h2>
                <ul>
                    <li>Git</li>
                    <li>GitHub</li>
                    <li>VS Code</li>
                    <li>Postman</li>
                    <li>npm</li>
                    <li>Browser DevTools</li>
                    <li>Responsive debugging tools</li>
                    <li>Figma</li>
                    <li>pgAdmin</li>
                </ul>
            </div>
        </div>
    </AboutSectionCard>
};
export default CoreSkills;