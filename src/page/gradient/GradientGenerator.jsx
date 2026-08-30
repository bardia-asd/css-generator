import ToolLayout from "@/components/layout/ToolLayout";
import GradientControls from "./components/GradientControls";
import { useState } from "react";
import GradientPreview from "./components/GradientPreview";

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
            output={<div>Code Output</div>}
        />
    );
};

export default GradientGenerator;
