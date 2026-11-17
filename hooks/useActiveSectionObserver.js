"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "@/i18n/navigation";
import { useActiveSection } from "@/contexts/active-context/useActiveSection";

const useActiveSectionObserver = (id, options = {}) => {

    const {
        threshold = 0.35,
        root = null,
        rootMargin = "-80px 0px -40% 0px",
    } = options;

    const ref = useRef(null);
    const pathname = usePathname();
    const { active, setActive } = useActiveSection();

    useEffect(() => {

        if (pathname !== "/") return;

        const element = ref.current;

        if (!element) return;

        if (typeof IntersectionObserver === "undefined") {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;

                if (active !== id) {
                    setActive(id);
                }
            },
            {
                root,
                rootMargin,
                threshold,
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [active, id, pathname, root, rootMargin, setActive, threshold]);

    return { ref };
};
export default useActiveSectionObserver;