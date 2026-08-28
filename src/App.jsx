import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";

const App = () => {
    return (
        <div className="p-5 max-w-md">
            <Label>TL</Label>
            <Input type="number" />
        </div>
    );
};

export default App;
