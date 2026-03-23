import classes from "./menu.module.css";

export const MenuIcon = ({ size = 24, color = "#000000", onClick }) => {
    return (<svg width={size}
        height={size}
        viewBox={`0 0 24 24`}
        fill="none"
        className={classes.svg}
        xmlns="http://www.w3.org/2000/svg"
        onClick={onClick}>
        <g clipPath="url(#clip0_4418_3746)">
            <path d="M3 7H21"
                className={classes.path}
                stroke={color}
                strokeWidth="1.5"
                strokeLinecap="round" />
            <path d="M9.49023 12H21.0002"
                className={classes.path}
                stroke={color}
                strokeWidth="1.5"
                strokeLinecap="round" />
            <path d="M3 12H5.99"
                className={classes.path}
                stroke={color}
                strokeWidth="1.5"
                strokeLinecap="round" />
            <path d="M3 17H21"
                className={classes.path}
                stroke={color}
                strokeWidth="1.5"
                strokeLinecap="round" />
        </g>
        <defs>
            <clipPath id="clip0_4418_3746">
                <rect width="24" height="24" fill="white" />
            </clipPath>
        </defs>
    </svg>);
};