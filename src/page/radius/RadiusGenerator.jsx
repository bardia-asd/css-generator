import ToolLayout from "@/components/layout/ToolLayout";
import CodeOutput from "@/components/shared/CodeOutput";

const RadiusGenerator = () => {
    return (
        <ToolLayout
            controls={<div>Radius Controls</div>}
            preview={<div>Radius Preview</div>}
            output={<CodeOutput />}
        />
    );
};

export default RadiusGenerator;
