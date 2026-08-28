import { Outlet } from "react-router";

const AppLayout = () => {
    return (
        <div className="flex min-h-dvh bg-background text-foreground">
            <Outlet />
        </div>
    );
};

export default AppLayout;
