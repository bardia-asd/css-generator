import { createBrowserRouter, Navigate } from "react-router";
import AppLayout from "@/components/layout/AppLayout";
import GradientGenerator from "@/page/gradient";
import ShadowGenerator from "@/page/shadow";
import RadiusGenerator from "@/page/radius";

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        children: [
            { index: true, element: <Navigate to="/gradient" replace /> },
            { path: "gradient", element: <GradientGenerator /> },
            { path: "shadow", element: <ShadowGenerator /> },
            { path: "radius", element: <RadiusGenerator /> },
        ],
    },
]);
