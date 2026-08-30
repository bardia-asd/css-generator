export const getGradientValue = (state) => {
    const { type, angle, colors } = state;

    const colorStops = colors
        .map((c) => `${c.color} ${c.position}%`)
        .join(", ");

    switch (type) {
        case "linear":
            return `linear-gradient(${angle}deg, ${colorStops})`;

        case "radial":
            return `radial-gradient(circle, ${colorStops})`;

        case "conic":
            return `conic-gradient(from ${angle}deg, ${colorStops})`;

        default:
            return "";
    }
};

export const getGradientCSS = (state) => {
    return `background: ${getGradientValue(state)};`;
};

export const getGradientTailwind = (state) => {
    const { type, angle, colors } = state;

    const colorStops = colors
        .map(({ color, position }) => `${color}_${position}%`)
        .join(",");

    switch (type) {
        case "linear":
            return `bg-[linear-gradient(${angle}deg,${colorStops})]`;

        case "radial":
            return `bg-[radial-gradient(${colorStops})]`;

        case "conic":
            return `bg-[conic-gradient(from_${angle}deg,${colorStops})]`;

        default:
            return "";
    }
};
