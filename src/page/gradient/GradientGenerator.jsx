import ToolLayout from "@/components/layout/ToolLayout";

const GradientGenerator = () => {
    return (
        <ToolLayout
            controls={<div>Gradient Controls</div>}
            preview={<div>Gradient Preview</div>}
            output={<div>Code Output</div>}
        />
    );
};

export default GradientGenerator;
