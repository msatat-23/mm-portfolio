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
                    <li>Next.js (App Router)</li>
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
                    <li>Zod</li>
                    <li>Context API</li>
                    <li>Custom Hooks</li>
                    <li>React Portals</li>
                    <li>Component-Based Architecture</li>
                    <li>Reusable Component Design</li>
                    <li>REST API Integration</li>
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
                    <li>Arabic / English RTL Support</li>
                    <li>Accessible UI Structure</li>
                </ul>
            </div>
            <div className={classes.inner}>
                <h2>
                    {t("skillbackend")}
                </h2>
                <ul>
                    <li>NestJS</li>
                    <li>Express.js</li>
                    <li>REST API Design</li>
                    <li>WebSockets (Socket.IO)</li>
                    <li>Swagger / OpenAPI</li>
                    <li>Scheduled Jobs</li>
                    <li>Role-Based Access Control</li>
                </ul>
            </div>
            <div className={classes.inner}>
                <h2>
                    {t("skilldb")}
                </h2>
                <ul>
                    <li>PostgreSQL</li>
                    <li>Prisma</li>
                    <li>Redis</li>
                    <li>SQL</li>
                    <li>Raw SQL (Transactions, Row Locking)</li>
                    <li>Schema Design & Migrations</li>
                </ul>
            </div>
            <div className={classes.inner}>
                <h2>
                    {t("skillauth")}
                </h2>
                <ul>
                    <li>JWT & Refresh Tokens</li>
                    <li>Sessions</li>
                    <li>RBAC & Permissions</li>
                    <li>CSRF Protection</li>
                    <li>NextAuth.js</li>
                </ul>
            </div>
            <div className={classes.inner}>
                <h2>
                    {t("skillintegrations")}
                </h2>
                <ul>
                    <li>Stripe</li>
                    <li>PayPal</li>
                    <li>Firebase Cloud Messaging</li>
                    <li>Cloudinary</li>
                    <li>Nodemailer</li>
                    <li>File Uploads</li>
                </ul>
            </div>
            <div className={classes.inner}>
                <h2>
                    {t("skilltesting")}
                </h2>
                <ul>
                    <li>Jest</li>
                    <li>Vitest</li>
                    <li>React Testing Library</li>
                    <li>Supertest</li>
                </ul>
            </div>
            <div className={classes.inner}>
                <h2>
                    {t("skillai")}
                </h2>
                <ul>
                    <li>Cursor</li>
                    <li>Codex</li>
                    <li>Claude Code</li>
                    <li>Custom Agent Skills</li>
                </ul>
            </div>
            <div className={classes.inner}>
                <h2>
                    {t("skilldev")}
                </h2>
                <ul>
                    <li>{t("skillpractice1")}</li>
                    <li>{t("skillpractice2")}</li>
                    <li>{t("skillpractice3")}</li>
                    <li>{t("skillpractice4")}</li>
                    <li>{t("skillpractice5")}</li>
                    <li>{t("skillpractice6")}</li>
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
                    <li>Figma</li>
                    <li>pgAdmin</li>
                    <li>Vercel</li>
                    <li>Netlify</li>
                    <li>Plesk</li>
                    <li>Cloudflare</li>
                </ul>
            </div>
        </div>
    </AboutSectionCard>
};
export default CoreSkills;