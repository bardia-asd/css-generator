import PropTypes from "prop-types";
import { getGradientValue } from "@/generators/gradient";

const GRADIENT_TYPES = {
    // Map each gradient type to its corresponding CSS function.
    linear: "linear-gradient",
    radial: "radial-gradient",
    conic: "conic-gradient",
};

const GradientPreview = ({ state }) => {
    return (
        <div className="flex flex-col items-center gap-6">
            {/* Live preview of the generated gradient */}
            <div
                className="size-52 rounded-xl transition-colors duration-100"
                style={{ background: getGradientValue(state) }}
            />

            {/* Display the CSS gradient function used by the preview */}
            <div className="bg-surface border border-border rounded-md py-2 px-4 font-mono text-xs text-muted-foreground tracking-widest">
                {GRADIENT_TYPES[state.type]}
            </div>
        </div>
    );
};

GradientPreview.propTypes = {
    // Current gradient configuration used to generate the preview
    state: PropTypes.shape({
        type: PropTypes.string.isRequired,
        angle: PropTypes.number.isRequired,
        colors: PropTypes.arrayOf(
            PropTypes.shape({
                id: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
                    .isRequired,
                color: PropTypes.string.isRequired,
                position: PropTypes.number.isRequired,
            }),
        ).isRequired,
    }).isRequired,
};

export default GradientPreview;
