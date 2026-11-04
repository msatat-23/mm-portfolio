import StatusPage from "@/components/statusPage/statusPage";

export const metadata = {
    title: "Page not found",
    robots: { index: false, follow: false },
};

export default function NotFound() {
    return <StatusPage variant="notFound" />;
}