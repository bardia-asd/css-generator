import { useState } from "react";

import ToolLayout from "@/components/layout/ToolLayout";
import CodeOutput from "@/components/shared/CodeOutput";
import RadiusControls from "./components/RadiusControls";
import RadiusPreview from "./components/RadiusPreview";

import { getRadiusCSS, getRadiusTailwind } from "@/generators/radius";

const initialRadiusState = {
    // Start with independent corner controls.
    linked: false,

    // Default value used when all corners are linked.
    uniform: 16,

    // Default radius for each individual corner.
    corners: {
        tl: 16,
        tr: 16,
        bl: 16,
        br: 16,
    },
};

const RadiusGenerator = () => {
    // Store the current border radius configuration.
    const [state, setState] = useState(initialRadiusState);

    // Update one or more radius properties.
    const updateRadius = (updates) => {
        setState((prev) => ({ ...prev, ...updates }));
    };

    return (
        <ToolLayout
            // Render radius controls in the sidebar.
            controls={<RadiusControls state={state} onUpdate={updateRadius} />}
            // Render the live radius preview.
            preview={<RadiusPreview state={state} />}
            // Render the generated CSS and Tailwind output.
            output={
                <CodeOutput
                    css={getRadiusCSS(state)}
                    tailwind={getRadiusTailwind(state)}
                />
            }
        />
    );
};

export default RadiusGenerator;
