import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "./components/ui/toggle-group";

const App = () => {
    const [unit, setUnit] = useState("px");

    return (
        <ToggleGroup
            type="single"
            value={unit}
            onValueChange={(value) => {
                if (value) setUnit(value);
            }}>
            <ToggleGroupItem value="px">px</ToggleGroupItem>
            <ToggleGroupItem value="rem">rem</ToggleGroupItem>
            <ToggleGroupItem value="%">%</ToggleGroupItem>
        </ToggleGroup>
    );
};

export default App;
