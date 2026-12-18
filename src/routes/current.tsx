import { createFileRoute, redirect } from "@tanstack/react-router";

// The original page is preserved in -current.tsx, excluded from file-based routing.
export const Route = createFileRoute("/current")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/", replace: true, statusCode: 301 });
  },
});
