import { useContext } from "react";
import { ThemeContext } from "./themeContext";



export const useThemeContext = () => {
    const ctx = useContext(ThemeContext);

    return ctx;
};