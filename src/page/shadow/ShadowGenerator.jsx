import { useState } from "react";

import ToolLayout from "@/components/layout/ToolLayout";
import CodeOutput from "@/components/shared/CodeOutput";
import ShadowControls from "./components/ShadowControls";
import ShadowPreview from "./components/ShadowPreview";
import { getShadowCSS, getShadowTailwind } from "@/generators/shadow";

const createShadow = () => ({
    id: crypto.randomUUID(),
    x: 0,
    y: 4,
    blur: 12,
    spread: 0,
    color: "#000000",
    opacity: 15,
    inset: false,
});

const initialShadowState = [createShadow()];

const ShadowGenerator = () => {
    // Store all shadow layers.
    const [state, setState] = useState(initialShadowState);

    // Add a new shadow layer with the default settings.
    const addShadow = () => {
        setState((prev) => [...prev, createShadow()]);
    };

    // Update the specified shadow layer.
    const updateShadow = (id, updates) =>
        setState((prev) =>
            prev.map((s) => (s.id === id ? { ...s, ...updates } : s)),
        );

    // Remove the specified shadow layer.
    const deleteShadow = (id) =>
        setState((prev) => prev.filter((s) => s.id !== id));

    return (
        <ToolLayout
            // Render shadow controls in the sidebar.
            controls={
                <ShadowControls
                    state={state}
                    onAddShadow={addShadow}
                    onUpdateShadow={updateShadow}
                    onDeleteShadow={deleteShadow}
                />
            }
            // Render the live shadow preview.
            preview={<ShadowPreview state={state} />}
            // Render the generated CSS and Tailwind output.
            output={
                <CodeOutput
                    css={getShadowCSS(state)}
                    tailwind={getShadowTailwind(state)}
                />
            }
        />
    );
};

export default ShadowGenerator;
