import { useContext } from "react";
import { ActiveSectionContext } from "./activeContext";

export const useActiveSection = () => {
    const ctx = useContext(ActiveSectionContext);

    if (!ctx) {
        throw new Error("useActiveSection must be used within ActiveSectionContextProvider");
    }

    return ctx;
};