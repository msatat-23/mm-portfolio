"use client";
import { useActiveSection } from "@/contexts/active-context/useActiveSection";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const useSectionObserver = (id) => {

    const pathName = usePathname();
    const ref = useRef();
    const [isVisible, setIsVisible] = useState(false);

    const { setActive } = useActiveSection();

    useEffect(() => {
        const handleScroll = () => {
            if (!(pathName === "/" || pathName.startsWith("/#"))) {
                return;
            }
            if (window.scrollY < 300) {
                setActive("home");
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, [pathName, setActive]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    if (pathName === "/" || pathName.startsWith("/#")) {
                        setIsVisible(true);
                        setActive(id);
                    }
                }
            },
            {
                threshold: [0.2, 0.8]
            }
        );

        if (ref.current) observer.observe(ref.current);

        return () => observer.disconnect();
    }, [id, setActive, pathName]);

    return { ref, isVisible };

};
export default useSectionObserver;