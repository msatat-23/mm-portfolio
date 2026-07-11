import Link from "next/link";
import classes from "./socials.module.css";
import GithubIcon from "@/icons/github";
import LinkedIn from "@/icons/linkedin";
import { SettingsIcon } from "@/icons/settings";
import { motion } from "motion/react";

const Socials = ({ setOpen, showSettings }) => {


    return <div className={classes.socials}>
        <Link
            href="https://github.com/msatat-23"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Muhammad Msatat GitHub profile">
            <GithubIcon />
        </Link>
        <Link
            href="https://www.linkedin.com/in/muhammad-msatat"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Muhammad Msatat LinkedIn profile">
            <LinkedIn />
        </Link>
        {
            showSettings &&
            <motion.button
                whileTap={{ rotate: 90 }}
                onClick={() => { setOpen(prev => !prev); }}
                aria-label="Open settings"
                type="button">
                <SettingsIcon />
            </motion.button>
        }
    </div>
};
export default Socials;