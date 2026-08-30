import { useState } from "react";

import ToolLayout from "@/components/layout/ToolLayout";
import CodeOutput from "@/components/shared/CodeOutput";
import GradientControls from "./components/GradientControls";
import GradientPreview from "./components/GradientPreview";

import { getGradientCSS, getGradientTailwind } from "@/generators/gradient";

const initialGradientState = {
    type: "linear",
    angle: 90,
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
    const [state, setState] = useState(initialGradientState);

    const updateState = (updates) => {
        setState((prev) => ({ ...prev, ...updates }));
    };

    const addColor = () => {
        setState((prev) => ({
            ...prev,
            colors: [
                ...prev.colors,
                { id: crypto.randomUUID(), color: "#ffffff", position: 50 },
            ],
        }));
    };

    const updateColor = (id, changes) => {
        setState((prev) => ({
            ...prev,
            colors: prev.colors.map((c) =>
                c.id === id ? { ...c, ...changes } : c,
            ),
        }));
    };

    const removeColor = (id) => {
        setState((prev) => ({
            ...prev,
            colors: prev.colors.filter((c) => c.id !== id),
        }));
    };

    return (
        <ToolLayout
            controls={
                <GradientControls
                    state={state}
                    onUpdate={updateState}
                    onAddColor={addColor}
                    onUpdateColor={updateColor}
                    onRemoveColor={removeColor}
                />
            }
            preview={<GradientPreview state={state} />}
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
