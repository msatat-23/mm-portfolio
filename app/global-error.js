"use client";

// Last-resort boundary: only used when the root layout itself crashes.
// It replaces the whole document, so it can't rely on the theme/i18n providers
// and carries its own minimal inline styling.
export default function GlobalError({ reset }) {
    return (
        <html lang="en" dir="ltr">
            <body
                style={{
                    margin: 0,
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column",
                    gap: "16px",
                    padding: "0 20px",
                    textAlign: "center",
                    background: "#191919",
                    color: "#cccccc",
                    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
                }}>
                <h1 style={{ margin: 0, fontSize: "2rem", color: "#a5b9ff" }}>
                    Something went wrong
                </h1>
                <p style={{ margin: 0, maxWidth: 420, lineHeight: 1.7, color: "#a7a7a7" }}>
                    An unexpected error occurred. Please try again.
                </p>
                <button
                    type="button"
                    onClick={() => reset()}
                    style={{
                        padding: "12px 24px",
                        border: 0,
                        borderRadius: 14,
                        cursor: "pointer",
                        fontSize: 15,
                        fontWeight: 700,
                        color: "#fff",
                        background: "linear-gradient(to right, #334155, #3b5ca8)",
                    }}>
                    Try again
                </button>
            </body>
        </html>
    );
}