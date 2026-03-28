"use client";
import { createContext, useEffect, useState } from "react";



export const ThemeContext = createContext();


const ThemeContextProvider = ({ children }) => {

    const [theme, setTheme] = useState("dark");

    useEffect(() => {
        const localTheme = localStorage.getItem("theme");
        if (localTheme) {
            setTheme(localTheme);
        }
    }, []);

    useEffect(() => {
        const root = document.documentElement;

        root.setAttribute("data-theme", theme);

    }, [theme]);

    const changeTheme = (theme) => {
        setTheme(theme);
        localStorage.setItem("theme", theme);
    };

    return <ThemeContext.Provider value={{ theme, changeTheme }}>
        {children}
    </ThemeContext.Provider>
};
export default ThemeContextProvider;