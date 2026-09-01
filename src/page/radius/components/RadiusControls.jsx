import PropTypes from "prop-types";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";

const RadiusControls = ({ state, onUpdate }) => {
    // Corner keys used throughout the radius controls.
    const corners = ["tl", "tr", "bl", "br"];

    // Get the active radius value for a corner.
    // When linked, all corners use the uniform value.
    const getCornerValue = (corner) =>
        state.linked ? state.uniform : state.corners[corner];

    // Update either the uniform radius or an individual corner.
    const handleCornerChange = (corner, value) => {
        const numericValue = Number(value);

        onUpdate(
            state.linked
                ? { ...state, uniform: numericValue }
                : {
                      ...state,
                      corners: {
                          ...state.corners,
                          [corner]: numericValue,
                      },
                  },
        );
    };

    return (
        <div className="flex flex-col gap-4">
            {/* Border radius controls section */}
            <span className="font-medium text-[10px] text-muted-foreground tracking-widest uppercase">
                Border Radius
            </span>

            <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between">
                    <span className="font-medium text-[10px] text-muted-foreground tracking-widest uppercase">
                        Corners
                    </span>

                    <div className="flex gap-1">
                        {/* Toggle between a uniform radius and individual corners */}
                        <Checkbox
                            id="uniform"
                            className="rounded-none size-3"
                            checked={state.linked}
                            onCheckedChange={(checked) =>
                                onUpdate({
                                    ...state,
                                    linked: checked,
                                })
                            }
                        />

                        <Label htmlFor="uniform">Uniform</Label>
                    </div>
                </div>

                {/* Visual layout for the four corner controls */}
                <div className="grid grid-cols-3 grid-rows-3 gap-2">
                    {corners.map((corner, i) => {
                        // Position each corner input around the center preview.
                        const positions = {
                            0: "col-start-1 row-start-1",
                            1: "col-start-3 row-start-1",
                            2: "col-start-1 row-start-3",
                            3: "col-start-3 row-start-3",
                        };

                        return (
                            <div
                                className={`text-center ${positions[i]}`}
                                key={corner}>
                                <Label
                                    htmlFor={corner}
                                    className="text-[10px] uppercase">
                                    {corner}
                                </Label>

                                <Input
                                    id={corner}
                                    type="number"
                                    value={getCornerValue(corner)}
                                    onChange={(e) =>
                                        handleCornerChange(
                                            corner,
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>
                        );
                    })}

                    {/* Center element representing the target being rounded */}
                    <div className="size-full border border-primary col-start-2 row-start-2" />
                </div>
            </div>

            {state.linked ? (
                /* Control all four corners with one slider */
                <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                        <span className="font-medium text-[10px] text-muted-foreground tracking-widest uppercase">
                            Radius
                        </span>

                        <span className="font-mono text-xs text-right">
                            {state.uniform}px
                        </span>
                    </div>

                    <Slider
                        min={0}
                        max={100}
                        value={[state.uniform]}
                        onValueChange={([value]) =>
                            onUpdate({
                                ...state,
                                uniform: value,
                            })
                        }
                    />
                </div>
            ) : (
                /* Control each corner independently */
                <div className="grid grid-cols-2 gap-3">
                    {corners.map((corner) => (
                        <div className="flex flex-col gap-1.5" key={corner}>
                            <div className="flex items-center justify-between">
                                <span className="font-medium text-[10px] text-muted-foreground tracking-widest uppercase">
                                    {corner}
                                </span>

                                <span className="font-mono text-xs text-right">
                                    {getCornerValue(corner)}px
                                </span>
                            </div>

                            <Slider
                                min={0}
                                max={100}
                                value={[getCornerValue(corner)]}
                                onValueChange={([value]) =>
                                    handleCornerChange(corner, value)
                                }
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

RadiusControls.propTypes = {
    // Current border radius configuration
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

    // Update the radius configuration
    onUpdate: PropTypes.func.isRequired,
};

export default RadiusControls;
