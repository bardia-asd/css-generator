import { createBrowserRouter, Navigate } from "react-router";
import AppLayout from "@/components/layout/AppLayout";
import Gradient from "@/page/gradient";
import Shadow from "@/page/shadow";
import Radius from "@/page/radius";

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        children: [
            { index: true, element: <Navigate to="/gradient" replace /> },
            { path: "gradient", element: <Gradient /> },
            { path: "shadow", element: <Shadow /> },
            { path: "radius", element: <Radius /> },
        ],
    },
]);
