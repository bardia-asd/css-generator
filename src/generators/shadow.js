import { hexToRgba } from "@/utils/utils";

export const getShadowValue = (state) => {
    // Convert each shadow layer into a valid CSS box-shadow value.
    return (
        state
            .map((s) => {
                // Convert the hex color and opacity into an RGBA color.
                const rgba = hexToRgba(s.color, s.opacity / 100);

                return `${s.inset ? "inset " : ""}${s.x}px ${s.y}px ${s.blur}px ${s.spread}px ${rgba}`;
            })
            // Combine multiple shadow layers into a single CSS value.
            .join(", ")
    );
};

export const getShadowCSS = (state) => {
    // Generate the complete CSS box-shadow declaration.
    return `box-shadow: ${getShadowValue(state)}`;
};

export const getShadowTailwind = (state) => {
    // Generate an arbitrary Tailwind shadow utility from the CSS value.
    return `shadow-[${getShadowValue(state).replaceAll(" ", "_")}]`;
};
