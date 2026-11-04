export default function robots() {
    const baseUrl = "https://muhammad-msatat.netlify.app";

    return {
        rules: {
            userAgent: "*",
            allow: "/",
        },
        sitemap: `${baseUrl}/sitemap.xml`,
    };
}