export const getRadiusValue = (state) => {
    // Use a single value when all corners are linked.
    if (state.linked) return `${state.uniform}px`;

    // Return individual corner values in CSS clockwise order.
    return `${state.corners.tl}px ${state.corners.tr}px ${state.corners.br}px ${state.corners.bl}px`;
};

export const getRadiusCSS = (state) => {
    // Generate the complete CSS border-radius declaration.
    return `border-radius: ${getRadiusValue(state)};`;
};

export const getRadiusTailwind = (state) => {
    // Use a single Tailwind utility when all corners share the same radius.
    if (state.linked) {
        return `rounded-[${state.uniform}px]`;
    }

    const { tl, tr, br, bl } = state.corners;

    // Generate an individual Tailwind utility for each corner.
    return [
        `rounded-tl-[${tl}px]`,
        `rounded-tr-[${tr}px]`,
        `rounded-br-[${br}px]`,
        `rounded-bl-[${bl}px]`,
    ].join(" ");
};
