import { NavLink } from "react-router";
import { Blend, Square, CornerDownRight } from "lucide-react";
import { cn } from "@/utils/utils";

// Navigation items for the available CSS generator tools.
// Each item defines its label, route, and icon.
const navItems = [
    { label: "Gradient", path: "/gradient", icon: Blend },
    { label: "Shadow", path: "/shadow", icon: Square },
    { label: "Radius", path: "/radius", icon: CornerDownRight },
];

const NavLinks = () => {
    return (
        <nav className="p-4">
            {/* Navigation section label */}
            <span className="font-medium text-[10px] text-muted-foreground tracking-widest uppercase">
                Tools
            </span>

            {/* Render each tool as a navigation link */}
            <div className="flex flex-col gap-2 mt-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            cn(
                                // Base styles shared by all navigation links
                                "flex items-center gap-2.5 px-2.5 py-2 text-sm rounded-sm",

                                // Highlight the link when its route is active
                                isActive
                                    ? "text-primary bg-primary/15 font-medium"
                                    : "hover:bg-muted text-muted-foreground",
                            )
                        }>
                        {/* Tool icon */}
                        <item.icon size={16} />

                        {/* Tool name */}
                        {item.label}
                    </NavLink>
                ))}
            </div>
        </nav>
    );
};

export default NavLinks;
