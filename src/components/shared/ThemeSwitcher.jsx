import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/useTheme";
import { Moon, Sun } from "lucide-react";

const ThemeSwitcher = () => {
    // Get the current theme and the function used to toggle between themes.
    const { theme, toggleTheme } = useTheme();

    return (
        <Button
            variant="ghost"
            onClick={toggleTheme}
            className="justify-start w-full text-sm">
            {/* Show the opposite theme's icon and label */}
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}

            {theme === "dark" ? "Light mode" : "Dark mode"}
        </Button>
    );
};

export default ThemeSwitcher;
