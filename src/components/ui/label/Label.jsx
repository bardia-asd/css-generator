import { forwardRef } from "react";
import PropTypes from "prop-types";
import { cn } from "@/utils/utils";

const Label = forwardRef(({ children, className = "", ...props }, ref) => {
    return (
        <label
            ref={ref}
            className={cn(
                "text-xs font-medium leading-none text-muted-foreground",
                "peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
                className,
            )}
            {...props}>
            {children}
        </label>
    );
});

Label.displayName = "Label";

Label.propTypes = {
    children: PropTypes.node,
    className: PropTypes.string,
};

export { Label };
