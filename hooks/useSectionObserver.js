"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useActiveSection } from "@/contexts/active-context/useActiveSection";

export default function useSectionObserver(id) {

    const ref = useRef(null);
    const [hasEntered, setHasEntered] = useState(false);

    const pathname = usePathname();

    const { setActive } = useActiveSection();

    useEffect(() => {

        if (pathname !== "/") return;

        const element = ref.current;

        if (!element) return;

        if (typeof IntersectionObserver === "undefined") {
            setHasEntered(true);
            setActive(id);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {

                const ratio = entry.intersectionRatio;

                if (entry.isIntersecting) {
                    setHasEntered(true);
                    setActive(id);
                }

                if (ratio > 0.5) {
                    setActive(id);
                }

            },
            {
                root: null,
                threshold: Array.from({ length: 101 }, (_, i) => i / 100),
                rootMargin: "-100px 0px -20% 0px",
            }
        );

        observer.observe(element);

        return () => observer.disconnect();

    }, [id, pathname, setActive]);

    return { ref, hasEntered };
}