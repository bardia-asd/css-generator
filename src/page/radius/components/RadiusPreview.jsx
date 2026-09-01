import PropTypes from "prop-types";
import { getRadiusValue } from "@/generators/radius";

const RadiusPreview = ({ state }) => {
    return (
        <div className="flex flex-col items-center gap-6">
            {/* Live preview of the generated border radius */}
            <div
                className="size-52 rounded-xl border border-primary bg-primary/15 transition-shadow duration-100"
                style={{ borderRadius: getRadiusValue(state) }}
            />

            {/* Display the CSS property being generated */}
            <div className="bg-surface border border-border rounded-md py-2 px-4 font-mono text-xs text-muted-foreground tracking-widest">
                border-radius
            </div>
        </div>
    );
};

RadiusPreview.propTypes = {
    // Current radius configuration used to generate the preview
    state: PropTypes.shape({
        linked: PropTypes.bool.isRequired,
        uniform: PropTypes.number.isRequired,
        corners: PropTypes.shape({
            tl: PropTypes.number.isRequired,
            tr: PropTypes.number.isRequired,
            bl: PropTypes.number.isRequired,
            br: PropTypes.number.isRequired,
        }).isRequired,
    }).isRequired,
};

export default RadiusPreview;
