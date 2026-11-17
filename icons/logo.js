import classes from "./logo.module.css";
import { Link } from "@/i18n/navigation";

export const Logo = () => {

    return <Link href="/">
        <svg width="60"
            height="26.6"
            viewBox="0 0 90 40"
            className={classes.logo}
            xmlns="http://www.w3.org/2000/svg">
            <text
                x="0"
                y="28"
                fontSize="26"
                fontFamily="monospace"
                fill="currentColor"
                className={classes.logoText}>
                &lt;MM /&gt;
            </text>
        </svg>
    </Link>
};
