import PropTypes from "prop-types";
import NavLinks from "@/components/shared/NavLinks";
import ThemeSwitcher from "@/components/shared/ThemeSwitcher";

const ToolLayout = ({ controls, preview, output }) => {
    return (
        <div className="flex min-h-dvh">
            {/* Sidebar containing branding, navigation, controls, and theme switcher */}
            <aside className="flex flex-col w-56 border-r border-sidebar-border bg-sidebar divide-y divide-border">
                {/* Application branding */}
                <div className="p-4">
                    <h2 className="text-sm tracking-tight font-semibold">
                        CSS Forge
                    </h2>

                    <span className="text-xs tracking-wide text-muted-foreground">
                        Effect Generator
                    </span>
                </div>

                {/* Navigation between available tools */}
                <NavLinks />

                {/* Tool-specific controls */}
                <div className="flex-1 p-4">{controls}</div>

                {/* Theme switcher */}
                <div className="p-2.5">
                    <ThemeSwitcher />
                </div>
            </aside>

            {/* Main preview area */}
            <div className="flex-1">{preview}</div>

            {/* Generated CSS / Tailwind output */}
            <div>{output}</div>
        </div>
    );
};

ToolLayout.propTypes = {
    // Controls rendered in the sidebar
    controls: PropTypes.node,

    // Preview of the generated effect
    preview: PropTypes.node,

    // Generated CSS or Tailwind code output
    output: PropTypes.node,
};

export default ToolLayout;
