import PropTypes from "prop-types";
import { Plus, Trash } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

const ShadowControls = ({
    state,
    onAddShadow,
    onUpdateShadow,
    onDeleteShadow,
}) => {
    return (
        <div className="flex flex-col gap-4">
            {/* Box shadow controls section */}
            <span className="font-medium text-[10px] text-muted-foreground tracking-widest uppercase">
                Box Shadow
            </span>

            {/* Render each shadow as an independent layer */}
            {state.map((s, i) => (
                <div
                    key={s.id}
                    className="flex flex-col gap-3 p-2 pb-4 rounded-md border border-border">
                    <div className="flex items-center justify-between">
                        {/* Display the current shadow layer number */}
                        <span className="font-medium text-[10px] text-muted-foreground tracking-widest uppercase">
                            Layer {i + 1}
                        </span>

                        <div className="flex items-center gap-1">
                            <div className="flex gap-1">
                                {/* Toggle between an outer and inset shadow */}
                                <Checkbox
                                    id={`shadow-inset-${s.id}`}
                                    className="rounded-none size-3"
                                    checked={s.inset}
                                    onCheckedChange={(checked) =>
                                        onUpdateShadow(s.id, {
                                            ...s,
                                            inset: checked,
                                        })
                                    }
                                />

                                <Label htmlFor={`shadow-inset-${s.id}`}>
                                    inset
                                </Label>
                            </div>

                            {/* Keep at least one shadow layer */}
                            {state.length >= 2 && (
                                <Button
                                    size="icon"
                                    variant="destructive"
                                    className="size-7 bg-transparent hover:bg-transparent text-muted-foreground hover:text-destructive"
                                    onClick={() => onDeleteShadow(s.id)}>
                                    <Trash size={12} />
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Control horizontal and vertical shadow offsets */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1.5">
                            <div className="flex items-center justify-between">
                                <span className="font-medium text-[10px] text-muted-foreground tracking-widest uppercase">
                                    x
                                </span>

                                <span className="font-mono text-xs text-right">
                                    {s.x}px
                                </span>
                            </div>

                            <Slider
                                min={-60}
                                max={60}
                                value={[s.x]}
                                onValueChange={([value]) =>
                                    onUpdateShadow(s.id, {
                                        ...s,
                                        x: value,
                                    })
                                }
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <div className="flex items-center justify-between">
                                <span className="font-medium text-[10px] text-muted-foreground tracking-widest uppercase">
                                    y
                                </span>

                                <span className="font-mono text-xs text-right">
                                    {s.y}px
                                </span>
                            </div>

                            <Slider
                                min={-60}
                                max={60}
                                value={[s.y]}
                                onValueChange={([value]) =>
                                    onUpdateShadow(s.id, {
                                        ...s,
                                        y: value,
                                    })
                                }
                            />
                        </div>

                        {/* Control the shadow blur */}
                        <div className="flex flex-col gap-1.5">
                            <div className="flex items-center justify-between">
                                <span className="font-medium text-[10px] text-muted-foreground tracking-widest uppercase">
                                    blur
                                </span>

                                <span className="font-mono text-xs text-right">
                                    {s.blur}px
                                </span>
                            </div>

                            <Slider
                                min={0}
                                max={80}
                                value={[s.blur]}
                                onValueChange={([value]) =>
                                    onUpdateShadow(s.id, {
                                        ...s,
                                        blur: value,
                                    })
                                }
                            />
                        </div>

                        {/* Control the shadow spread */}
                        <div className="flex flex-col gap-1.5">
                            <div className="flex items-center justify-between">
                                <span className="font-medium text-[10px] text-muted-foreground tracking-widest uppercase">
                                    spread
                                </span>

                                <span className="font-mono text-xs text-right">
                                    {s.spread}px
                                </span>
                            </div>

                            <Slider
                                min={-30}
                                max={30}
                                value={[s.spread]}
                                onValueChange={([value]) =>
                                    onUpdateShadow(s.id, {
                                        ...s,
                                        spread: value,
                                    })
                                }
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        {/* Select the shadow color */}
                        <Input
                            type="color"
                            className="size-7 p-0.5 shrink-0 rounded-sm cursor-pointer"
                            value={s.color}
                            onChange={(e) =>
                                onUpdateShadow(s.id, {
                                    color: e.target.value,
                                })
                            }
                        />

                        <div className="flex flex-col gap-1.5 flex-1">
                            <div className="flex items-center justify-between">
                                <span className="font-medium text-[10px] text-muted-foreground tracking-widest uppercase">
                                    opacity
                                </span>

                                <span className="font-mono text-xs text-right">
                                    {s.opacity}%
                                </span>
                            </div>

                            {/* Adjust shadow transparency */}
                            <Slider
                                min={0}
                                max={100}
                                value={[s.opacity]}
                                onValueChange={([value]) =>
                                    onUpdateShadow(s.id, {
                                        ...s,
                                        opacity: value,
                                    })
                                }
                            />
                        </div>
                    </div>
                </div>
            ))}

            {/* Add another shadow layer */}
            <Button
                variant="outline"
                className="border-dashed bg-transparent text-muted-foreground"
                onClick={onAddShadow}>
                <Plus size={18} />
                Add Layer
            </Button>
        </div>
    );
};

ShadowControls.propTypes = {
    // Current shadow layers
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

    // Add a new shadow layer
    onAddShadow: PropTypes.func.isRequired,

    // Update an existing shadow layer
    onUpdateShadow: PropTypes.func.isRequired,

    // Delete a shadow layer
    onDeleteShadow: PropTypes.func.isRequired,
};

export default ShadowControls;
