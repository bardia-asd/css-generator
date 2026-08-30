import { Plus, Trash } from "lucide-react";
import PropTypes from "prop-types";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input/input";

const GradientControls = ({
    state,
    onUpdate,
    onAddColor,
    onUpdateColor,
    onRemoveColor,
}) => {
    return (
        <div>
            {/* Gradient controls section */}
            <span className="font-medium text-[10px] text-muted-foreground tracking-widest uppercase">
                Gradient
            </span>

            {/* Select the gradient type */}
            <div className="flex flex-col gap-2 mt-3">
                <span className="font-medium text-[10px] text-muted-foreground tracking-widest uppercase">
                    Type
                </span>

                <ToggleGroup
                    type="single"
                    defaultValue={state.type}
                    onValueChange={(value) => onUpdate({ type: value })}>
                    <ToggleGroupItem
                        value="linear"
                        variant="outline"
                        size="sm"
                        className="flex-1 data-[state=on]:border-primary data-[state=on]:text-primary data-[state=on]:bg-primary/15 capitalize">
                        linear
                    </ToggleGroupItem>

                    <ToggleGroupItem
                        value="radial"
                        variant="outline"
                        size="sm"
                        className="flex-1 data-[state=on]:border-primary data-[state=on]:text-primary data-[state=on]:bg-primary/15 capitalize">
                        radial
                    </ToggleGroupItem>

                    <ToggleGroupItem
                        value="conic"
                        variant="outline"
                        size="sm"
                        className="flex-1 data-[state=on]:border-primary data-[state=on]:text-primary data-[state=on]:bg-primary/15 capitalize">
                        conic
                    </ToggleGroupItem>
                </ToggleGroup>
            </div>

            {/* Control the gradient angle */}
            {state.type !== "radial" && (
                <div className="flex flex-col gap-2 mt-3">
                    <div className="flex items-center justify-between">
                        <span className="font-medium text-[10px] text-muted-foreground tracking-widest uppercase">
                            Angle
                        </span>

                        <span className="font-mono text-xs text-right">
                            {state.angle}°
                        </span>
                    </div>

                    <Slider
                        min={0}
                        max={360}
                        value={[state.angle]}
                        onValueChange={([value]) => onUpdate({ angle: value })}
                    />
                </div>
            )}

            {/* Manage gradient color stops */}
            <div className="flex flex-col gap-2 mt-3">
                <div className="flex items-center justify-between">
                    <span className="font-medium text-[10px] text-muted-foreground tracking-widest uppercase">
                        Color Stops
                    </span>

                    {/* Add a new color stop */}
                    <Button
                        size="sm"
                        variant="secondary"
                        className="text-[10px] px-2 gap-1 h-7 rounded-sm"
                        onClick={onAddColor}>
                        <Plus size={12} /> Add
                    </Button>
                </div>

                {/* Render all color stops */}
                <div className="flex flex-col gap-2.5">
                    {state.colors.map((color) => (
                        <div key={color.id} className="flex items-center gap-2">
                            {/* Color picker */}
                            <Input
                                type="color"
                                className="size-7 p-0.5 shrink-0 rounded-sm cursor-pointer"
                                value={color.color}
                                onChange={(e) =>
                                    onUpdateColor(color.id, {
                                        color: e.target.value,
                                    })
                                }
                            />

                            <div className="flex-1 flex flex-col gap-1.5">
                                {/* Display the current stop position */}
                                <span className="font-mono text-xs text-right">
                                    {color.position}%
                                </span>

                                {/* Adjust the color stop position */}
                                <Slider
                                    min={0}
                                    max={100}
                                    value={[color.position]}
                                    onValueChange={([value]) =>
                                        onUpdateColor(color.id, {
                                            position: value,
                                        })
                                    }
                                />
                            </div>

                            {/* Allow removing stops only when more than two exist */}
                            {state.colors.length > 2 && (
                                <Button
                                    size="icon"
                                    variant="destructive"
                                    className="size-7 bg-transparent hover:bg-transparent text-muted-foreground hover:text-destructive"
                                    onClick={() => onRemoveColor(color.id)}>
                                    <Trash size={12} />
                                </Button>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

GradientControls.propTypes = {
    // Current gradient configuration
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

    // Update general gradient settings
    onUpdate: PropTypes.func.isRequired,

    // Add a new color stop
    onAddColor: PropTypes.func.isRequired,

    // Update an existing color stop
    onUpdateColor: PropTypes.func.isRequired,

    // Remove a color stop
    onRemoveColor: PropTypes.func.isRequired,
};

export default GradientControls;
