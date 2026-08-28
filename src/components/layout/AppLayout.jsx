import { Outlet } from "react-router";

const AppLayout = () => {
    return (
        <div className="flex min-h-dvh bg-background text-foreground">
            <main className="min-w-0 flex-1">
                <Outlet />
            </main>
        </div>
    );
};

export default AppLayout;
