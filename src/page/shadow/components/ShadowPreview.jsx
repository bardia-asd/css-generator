import PropTypes from "prop-types";
import { getShadowValue } from "@/generators/shadow";

const ShadowPreview = ({ state }) => {
    return (
        <div className="flex flex-col items-center gap-6">
            {/* Live preview of all shadow layers */}
            <div
                className="size-52 rounded-xl border border-border bg-primary/15 transition-shadow duration-100"
                style={{ boxShadow: getShadowValue(state) }}
            />

            {/* Display the CSS property and number of active layers */}
            <div className="bg-surface border border-border rounded-md py-2 px-4 font-mono text-xs text-muted-foreground tracking-widest">
                box-shadow · {state.length} layer(s)
            </div>
        </div>
    );
};

ShadowPreview.propTypes = {
    // Current shadow layers used to generate the preview
    state: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
                .isRequired,
            x: PropTypes.number.isRequired,
            y: PropTypes.number.isRequired,
            blur: PropTypes.number.isRequired,
            spread: PropTypes.number.isRequired,
            color: PropTypes.string.isRequired,
            opacity: PropTypes.number.isRequired,
            inset: PropTypes.bool.isRequired,
        }),
    ).isRequired,
};

export default ShadowPreview;
