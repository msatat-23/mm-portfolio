"use client";
import { createContext, useState } from "react";



export const ActiveSectionContext = createContext();


const ActiveSectionContextProvider = ({ children }) => {

    const [active, setActive] = useState("home");

    return <ActiveSectionContext.Provider value={{ active, setActive }}>
        {children}
    </ActiveSectionContext.Provider>

};
export default ActiveSectionContextProvider;