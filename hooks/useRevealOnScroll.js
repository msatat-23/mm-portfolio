"use client";

import { useEffect, useRef, useState } from "react";


const useRevealOnScroll = (options = {}) => {

    const {
        threshold = 0.35,
        root = null,
        rootMargin = "0px",
        once = true,
    } = options;

    const ref = useRef(null);

    const [hasEntered, setHasEntered] = useState(false);

    useEffect(() => {

        const element = ref.current;

        if (!element) return;

        if (hasEntered && once) return;

        if (typeof IntersectionObserver === "undefined") {
            setHasEntered(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {

                if (entry.isIntersecting) {

                    setHasEntered(true);

                    if (once) {

                        observer.unobserve(entry.target);

                    }

                } else if (!once) {

                    setHasEntered(false);

                }
            },
            {
                root,
                rootMargin,
                threshold,
            });


        observer.observe(element);

        return () => observer.disconnect();

    }, [hasEntered, once, root, rootMargin, threshold]);

    return { ref, hasEntered };
};
export default useRevealOnScroll;