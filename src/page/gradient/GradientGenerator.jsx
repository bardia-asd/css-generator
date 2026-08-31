import { useState } from "react";

import ToolLayout from "@/components/layout/ToolLayout";
import CodeOutput from "@/components/shared/CodeOutput";
import GradientControls from "./components/GradientControls";
import GradientPreview from "./components/GradientPreview";

import { getGradientCSS, getGradientTailwind } from "@/generators/gradient";

const initialGradientState = {
    // Default gradient configuration
    type: "linear",
    angle: 90,

    // Initial color stops for the gradient
    colors: [
        {
            id: crypto.randomUUID(),
            color: "#00A086",
            position: 0,
        },
        {
            id: crypto.randomUUID(),
            color: "#4657C8",
            position: 100,
        },
    ],
};

const GradientGenerator = () => {
    // Store the complete gradient configuration.
    const [state, setState] = useState(initialGradientState);

    // Update one or more general gradient properties.
    const updateState = (updates) => {
        setState((prev) => ({ ...prev, ...updates }));
    };

    // Add a new color stop at the middle of the gradient.
    const addColor = () => {
        setState((prev) => ({
            ...prev,
            colors: [
                ...prev.colors,
                {
                    id: crypto.randomUUID(),
                    color: "#ffffff",
                    position: 50,
                },
            ],
        }));
    };

    // Update the properties of an existing color stop.
    const updateColor = (id, changes) => {
        setState((prev) => ({
            ...prev,
            colors: prev.colors.map((c) =>
                c.id === id ? { ...c, ...changes } : c,
            ),
        }));
    };

    // Remove a color stop by its unique ID.
    const removeColor = (id) => {
        setState((prev) => ({
            ...prev,
            colors: prev.colors.filter((c) => c.id !== id),
        }));
    };

    return (
        <ToolLayout
            // Render gradient controls in the sidebar.
            controls={
                <GradientControls
                    state={state}
                    onUpdate={updateState}
                    onAddColor={addColor}
                    onUpdateColor={updateColor}
                    onRemoveColor={removeColor}
                />
            }
            // Render the live gradient preview.
            preview={<GradientPreview state={state} />}
            // Render the generated CSS and Tailwind output.
            output={
                <CodeOutput
                    css={getGradientCSS(state)}
                    tailwind={getGradientTailwind(state)}
                />
            }
        />
    );
};

export default GradientGenerator;
