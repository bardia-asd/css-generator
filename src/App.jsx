import { useState } from "react";
import { Slider } from "./components/ui/slider";

const App = () => {
    const [radius, setRadius] = useState(8);

    return (
        <div className="p-5 max-w-md">
            <Slider
                min={0}
                max={32}
                defaultValue={[radius]}
                onChange={(e) => setRadius(Number(e.target.value))}
            />
        </div>
    );
};

export default App;
