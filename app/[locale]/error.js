"use client";

import { useEffect } from "react";
import StatusPage from "@/components/statusPage/statusPage";

// Catches errors thrown while rendering any route below the root layout.
// The navbar, footer, theme and language stay intact because the layout is not replaced.
export default function Error({ error, reset }) {

    useEffect(() => {
        console.error(error);
    }, [error]);

    return <StatusPage variant="error" onRetry={reset} digest={error?.digest} />;
}