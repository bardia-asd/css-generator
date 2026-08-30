export const getGradientCSS = (state) => {
    const { type, angle, colors } = state;

    const colorStops = colors
        .map((c) => `${c.color} ${c.position}%`)
        .join(", ");

    switch (type) {
        case "linear":
            return {
                background: `linear-gradient(${angle}deg, ${colorStops})`,
            };

        case "radial":
            return { background: `radial-gradient(circle, ${colorStops})` };

        case "conic":
            return {
                background: `conic-gradient(from ${angle}deg, ${colorStops})`,
            };

        default:
            return {};
    }
};
