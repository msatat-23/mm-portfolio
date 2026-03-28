"use client";
import { useEffect, useState } from "react";


const useIsMobile = () => {

    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {

        const handler = () => {
            setIsMobile(window.innerWidth < 768);
        }

        handler();
        window.addEventListener("resize", handler);

        return () => window.removeEventListener("resize", handler);
    }, []);

    return { isMobile };
};
export default useIsMobile;