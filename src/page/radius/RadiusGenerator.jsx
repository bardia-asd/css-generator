import ToolLayout from "@/components/layout/ToolLayout";

const RadiusGenerator = () => {
    return (
        <ToolLayout
            controls={<div>Radius Controls</div>}
            preview={<div>Radius Preview</div>}
            output={<div>Code Output</div>}
        />
    );
};

export default RadiusGenerator;
