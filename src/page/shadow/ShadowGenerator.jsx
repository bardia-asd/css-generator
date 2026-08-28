import ToolLayout from "@/components/layout/ToolLayout";

const ShadowGenerator = () => {
    return (
        <ToolLayout
            controls={<div>Shadow Controls</div>}
            preview={<div>Shadow Preview</div>}
            output={<div>Code Output</div>}
        />
    );
};

export default ShadowGenerator;
