import { useContext } from "react";
import { ActiveSectionContext } from "./activeContext";



export const useActiveSection = () => {

    const ctx = useContext(ActiveSectionContext);

    return ctx;
};
